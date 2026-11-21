import ConnectedDB from "@/lib/db";
import { authenticate } from "@/middlewares/auth";
import { Showcase } from "@/models/Index";
import { createShowcaseSchema } from "@/validations/showcaseSchema";
import { NextRequest, NextResponse } from "next/server";
import path from "path";
import fs from "fs/promises";
import { v4 as uuidv4 } from "uuid";

const articlePopulate = {
  path: "articles.article",
  select:
    "title slug excerpt coverImage status views readingTime publishedAt likeCount author categories articleCategory",
  populate: [
    { path: "author", select: "fullname username image" },
    { path: "categories", select: "name slug icon" },
    { path: "articleCategory", select: "name slug" },
  ],
};

const subsectionArticlePopulate = {
  path: "subsections.articles.article",
  select:
    "title slug excerpt coverImage status views readingTime publishedAt likeCount author categories",
  populate: [
    { path: "author", select: "fullname username image" },
    { path: "categories", select: "name slug icon" },
  ],
};

export async function GET(req: NextRequest) {
  try {
    await ConnectedDB();

    const { searchParams } = new URL(req.url);
    const onlyActive = searchParams.get("active") !== "false";
    const featured = searchParams.get("featured");
    const withArticles = searchParams.get("articles") !== "false";

    const query: Record<string, unknown> = {};
    if (onlyActive) query.isActive = true;
    if (featured === "true") query.isFeatured = true;

    let q = Showcase.find(query)
      .populate("createdBy", "fullname username image")
      .sort({ order: 1, createdAt: -1 })
      .select("-__v");

    if (withArticles) {
      q = q.populate(articlePopulate).populate(subsectionArticlePopulate);
    }

    const items = await q.lean();
    const user = await authenticate(req).catch(() => null);
    const isAdmin = user?.role === "admin";

    const data = items.map((item: any) => {
      if (isAdmin) return item;

      return {
        ...item,
        articles: (item.articles || [])
          .filter((a: any) => a.article?.status === "published")
          .sort((a: any, b: any) => (a.order ?? 0) - (b.order ?? 0)),
        subsections: (item.subsections || [])
          .filter((s: any) => s.isActive !== false)
          .map((s: any) => ({
            ...s,
            articles: (s.articles || [])
              .filter((a: any) => a.article?.status === "published")
              .sort((a: any, b: any) => (a.order ?? 0) - (b.order ?? 0)),
          }))
          .sort((a: any, b: any) => (a.order ?? 0) - (b.order ?? 0)),
      };
    });

    return NextResponse.json({ success: true, data }, { status: 200 });
  } catch (err: any) {
    console.error("GET showcases error:", err);
    return NextResponse.json(
      { success: false, message: "خطا در دریافت ویترین‌ها" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    await ConnectedDB();

    const admin = await authenticate(req);
    if (!admin || admin.role !== "admin") {
      return NextResponse.json(
        { success: false, message: "فقط مدیر مجاز است" },
        { status: 401 }
      );
    }

    const formData = await req.formData();

    const title = formData.get("title") as string | null;
    const slug = formData.get("slug") as string | null;
    const description = formData.get("description") as string | null;
    const isActiveRaw = formData.get("isActive");
    const isFeaturedRaw = formData.get("isFeatured");
    const orderRaw = formData.get("order");
    const coverImage = formData.get("coverImage") as File | null;
    const subsectionsRaw = formData.get("subsections") as string | null;

    let isActive = true;
    if (isActiveRaw !== null) {
      const v = String(isActiveRaw).toLowerCase();
      isActive = !(v === "false" || v === "0");
    }

    let isFeatured = false;
    if (isFeaturedRaw !== null) {
      const v = String(isFeaturedRaw).toLowerCase();
      isFeatured = v === "true" || v === "1";
    }

    const order = orderRaw ? parseInt(String(orderRaw), 10) : 0;

    let subsections: unknown[] = [];
    if (subsectionsRaw) {
      try {
        const parsed = JSON.parse(subsectionsRaw);
        subsections = Array.isArray(parsed) ? parsed : [];
      } catch {
        return NextResponse.json(
          { success: false, message: "فرمت subsections نامعتبر است" },
          { status: 400 }
        );
      }
    }

    let coverImagePath: string | null = null;
    if (coverImage && coverImage.size > 0) {
      const allowed = ["image/png", "image/jpeg", "image/jpg", "image/webp"];
      if (!allowed.includes(coverImage.type)) {
        return NextResponse.json(
          { success: false, message: "فرمت تصویر نامعتبر است" },
          { status: 422 }
        );
      }
      if (coverImage.size > 3 * 1024 * 1024) {
        return NextResponse.json(
          { success: false, message: "حداکثر حجم ۳ مگابایت" },
          { status: 422 }
        );
      }

      const ext = path.extname(coverImage.name);
      const filename = `showcase_${uuidv4()}${ext}`;
      const uploadDir = path.join(
        process.cwd(),
        "public",
        "uploads",
        "showcases"
      );
      await fs.mkdir(uploadDir, { recursive: true });
      await fs.writeFile(
        path.join(uploadDir, filename),
        Buffer.from(await coverImage.arrayBuffer())
      );
      coverImagePath = `/uploads/showcases/${filename}`;
    }

    const data = {
      title: title?.trim(),
      slug: slug?.trim()?.toLowerCase(),
      description: description?.trim() || null,
      isActive,
      isFeatured,
      order: Number.isNaN(order) ? 0 : order,
      coverImage: coverImagePath,
      subsections,
      articles: [],
    };

    try {
      await createShowcaseSchema.validate(data, { abortEarly: false });
    } catch (err: any) {
      return NextResponse.json(
        {
          success: false,
          message: "اطلاعات معتبر نیست",
          errors: err.errors,
        },
        { status: 400 }
      );
    }

    const exists = await Showcase.findOne({
      $or: [{ title: data.title }, { slug: data.slug }],
    });
    if (exists) {
      return NextResponse.json(
        { success: false, message: "عنوان یا slug تکراری است" },
        { status: 409 }
      );
    }

    const showcase = await Showcase.create({
      ...data,
      createdBy: admin._id,
    });

    return NextResponse.json(
      {
        success: true,
        message: "ویترین با موفقیت ایجاد شد",
        data: showcase,
      },
      { status: 201 }
    );
  } catch (err: any) {
    console.error("POST showcase error:", err);
    return NextResponse.json(
      { success: false, message: "خطا در ایجاد ویترین" },
      { status: 500 }
    );
  }
};