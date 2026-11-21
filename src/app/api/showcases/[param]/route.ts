import ConnectedDB from "@/lib/db";
import { authenticate } from "@/middlewares/auth";
import { Article, Showcase } from "@/models/Index";
import { updateShowcaseSchema } from "@/validations/showcaseSchema";
import { Types } from "mongoose";
import { NextRequest, NextResponse } from "next/server";
import path from "path";
import fs from "fs/promises";
import { v4 as uuidv4 } from "uuid";

const isObjectId = (v: string) => Types.ObjectId.isValid(v);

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

const sortMap: Record<string, Record<string, 1 | -1>> = {
  newest: { publishedAt: -1, createdAt: -1 },
  oldest: { publishedAt: 1, createdAt: 1 },
  views: { views: -1 },
  likes: { likeCount: -1 },
  comments: { views: -1 },
};

async function resolveAutoArticles(sortBy: string, limit: number) {
  const sort = sortMap[sortBy] || sortMap.newest;
  return Article.find({ status: "published" })
    .sort(sort)
    .limit(limit)
    .populate("author", "fullname username image")
    .populate("categories", "name slug icon")
    .select(
      "title slug excerpt coverImage status views readingTime publishedAt likeCount author categories"
    )
    .lean();
}

async function findShowcase(param: string) {
  const q = isObjectId(param)
    ? Showcase.findById(param)
    : Showcase.findOne({ slug: param });

  return q
    .populate("createdBy", "fullname username image")
    .populate(articlePopulate)
    .populate(subsectionArticlePopulate)
    .select("-__v")
    .lean();
}

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ param: string }> }
) {
  try {
    await ConnectedDB();

    const { param } = await params;
    const { searchParams } = new URL(req.url);
    const limit = Math.min(
      50,
      Math.max(1, parseInt(searchParams.get("limit") || "50", 10))
    );

    const showcase: any = await findShowcase(param);
    if (!showcase) {
      return NextResponse.json(
        { success: false, message: "ویترین یافت نشد" },
        { status: 404 }
      );
    }

    const user = await authenticate(req).catch(() => null);
    const isAdmin = user?.role === "admin";

    if (!isAdmin && showcase.isActive === false) {
      return NextResponse.json(
        { success: false, message: "ویترین یافت نشد" },
        { status: 404 }
      );
    }

    let articles = (showcase.articles || []).filter((a: any) => a.article);
    if (!isAdmin) {
      articles = articles.filter(
        (a: any) => a.article?.status === "published"
      );
    }
    articles = articles
      .sort((a: any, b: any) => (a.order ?? 0) - (b.order ?? 0))
      .slice(0, limit);

    const subsections = [];
    for (const sub of showcase.subsections || []) {
      if (!isAdmin && sub.isActive === false) continue;

      if (sub.mode === "auto" && sub.sortBy) {
        const autoArticles = await resolveAutoArticles(
          sub.sortBy,
          sub.limit || 8
        );
        subsections.push({
          ...sub,
          articles: autoArticles.map((article, index) => ({
            order: index,
            article,
          })),
        });
      } else {
        let subArticles = (sub.articles || []).filter((a: any) => a.article);
        if (!isAdmin) {
          subArticles = subArticles.filter(
            (a: any) => a.article?.status === "published"
          );
        }
        subArticles = subArticles
          .sort((a: any, b: any) => (a.order ?? 0) - (b.order ?? 0))
          .slice(0, sub.limit || 8);

        subsections.push({ ...sub, articles: subArticles });
      }
    }

    subsections.sort((a: any, b: any) => (a.order ?? 0) - (b.order ?? 0));

    return NextResponse.json(
      {
        success: true,
        data: {
          ...showcase,
          articles,
          subsections,
        },
      },
      { status: 200 }
    );
  } catch (err: any) {
    console.error("GET showcase error:", err);
    return NextResponse.json(
      { success: false, message: "خطا در دریافت ویترین" },
      { status: 500 }
    );
  }
};

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ param: string }> }
) {
  try {
    await ConnectedDB();

    const admin = await authenticate(req);
    if (!admin || admin.role !== "admin") {
      return NextResponse.json(
        { success: false, message: "فقط مدیر مجاز است" },
        { status: 401 }
      );
    }

    const { param } = await params;
    if (!isObjectId(param)) {
      return NextResponse.json(
        { success: false, message: "برای ویرایش از id استفاده کنید" },
        { status: 400 }
      );
    }

    const showcase = await Showcase.findById(param);
    if (!showcase) {
      return NextResponse.json(
        { success: false, message: "ویترین یافت نشد" },
        { status: 404 }
      );
    }

    const formData = await req.formData();
    const updateData: Record<string, unknown> = {};

    const title = formData.get("title") as string | null;
    const slug = formData.get("slug") as string | null;
    const description = formData.get("description") as string | null;
    const isActiveRaw = formData.get("isActive");
    const isFeaturedRaw = formData.get("isFeatured");
    const orderRaw = formData.get("order");
    const coverImage = formData.get("coverImage") as File | null;
    const removeCover = formData.get("removeCover") === "true";

    if (title) updateData.title = title.trim();
    if (slug) updateData.slug = slug.trim().toLowerCase();
    if (description !== null) {
      updateData.description = description.trim() || null;
    }

    if (isActiveRaw !== null) {
      const v = String(isActiveRaw).toLowerCase();
      updateData.isActive = !(v === "false" || v === "0");
    }
    if (isFeaturedRaw !== null) {
      const v = String(isFeaturedRaw).toLowerCase();
      updateData.isFeatured = v === "true" || v === "1";
    }
    if (orderRaw !== null) {
      const n = parseInt(String(orderRaw), 10);
      if (!Number.isNaN(n)) updateData.order = n;
    }

    if (removeCover) {
      if (showcase.coverImage) {
        await fs
          .unlink(path.join(process.cwd(), "public", showcase.coverImage))
          .catch(() => {});
      }
      updateData.coverImage = null;
    } else if (coverImage && coverImage.size > 0) {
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
      if (showcase.coverImage) {
        await fs
          .unlink(path.join(process.cwd(), "public", showcase.coverImage))
          .catch(() => {});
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
      updateData.coverImage = `/uploads/showcases/${filename}`;
    }

    try {
      await updateShowcaseSchema.validate(
        {
          title: (updateData.title as string) ?? showcase.title,
          slug: (updateData.slug as string) ?? showcase.slug,
        },
        { abortEarly: false }
      );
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

    if (updateData.title || updateData.slug) {
      const dup = await Showcase.findOne({
        _id: { $ne: param },
        $or: [
          ...(updateData.title ? [{ title: updateData.title }] : []),
          ...(updateData.slug ? [{ slug: updateData.slug }] : []),
        ],
      });
      if (dup) {
        return NextResponse.json(
          { success: false, message: "عنوان یا slug تکراری است" },
          { status: 409 }
        );
      }
    }

    const updated = await Showcase.findByIdAndUpdate(param, updateData, {
      new: true,
    })
      .populate("createdBy", "fullname username image")
      .lean();

    return NextResponse.json(
      {
        success: true,
        message: "ویترین با موفقیت ویرایش شد",
        data: updated,
      },
      { status: 200 }
    );
  } catch (err: any) {
    console.error("PUT showcase error:", err);
    return NextResponse.json(
      { success: false, message: "خطا در ویرایش ویترین" },
      { status: 500 }
    );
  }
};

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ param: string }> }
) {
  try {
    await ConnectedDB();

    const admin = await authenticate(req);
    if (!admin || admin.role !== "admin") {
      return NextResponse.json(
        { success: false, message: "فقط مدیر مجاز است" },
        { status: 401 }
      );
    }

    const { param } = await params;
    if (!isObjectId(param)) {
      return NextResponse.json(
        { success: false, message: "برای حذف از id استفاده کنید" },
        { status: 400 }
      );
    }

    const showcase = await Showcase.findById(param);
    if (!showcase) {
      return NextResponse.json(
        { success: false, message: "ویترین یافت نشد" },
        { status: 404 }
      );
    }

    if (showcase.coverImage) {
      await fs
        .unlink(path.join(process.cwd(), "public", showcase.coverImage))
        .catch(() => {});
    }

    await Showcase.findByIdAndDelete(param);

    return NextResponse.json(
      { success: true, message: "ویترین با موفقیت حذف شد" },
      { status: 200 }
    );
  } catch (err: any) {
    console.error("DELETE showcase error:", err);
    return NextResponse.json(
      { success: false, message: "خطا در حذف ویترین" },
      { status: 500 }
    );
  }
};