import ConnectedDB from "@/lib/db";
import { authenticate } from "@/middlewares/auth";
import { Showcase } from "@/models/Index";
import {
  createSubsectionSchema,
  reorderSubsectionsSchema,
} from "@/validations/showcaseSchema";
import { Types } from "mongoose";
import { NextRequest, NextResponse } from "next/server";

const isObjectId = (v: string) => Types.ObjectId.isValid(v);

export async function POST(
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
        { success: false, message: "از id ویترین استفاده کنید" },
        { status: 400 }
      );
    }

    const body = await req.json();
    try {
      await createSubsectionSchema.validate(body, { abortEarly: false });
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

    const showcase = await Showcase.findById(param);
    if (!showcase) {
      return NextResponse.json(
        { success: false, message: "ویترین یافت نشد" },
        { status: 404 }
      );
    }

    const slug = String(body.slug).toLowerCase().trim();
    if (showcase.subsections.some((s: any) => s.slug === slug)) {
      return NextResponse.json(
        { success: false, message: "slug زیربخش تکراری است" },
        { status: 409 }
      );
    }

    showcase.subsections.push({
      title: body.title.trim(),
      slug,
      mode: body.mode || "manual",
      sortBy: body.mode === "auto" ? body.sortBy : null,
      articles: [],
      limit: body.limit ?? 8,
      order: body.order ?? showcase.subsections.length,
      isActive: body.isActive !== false,
    });

    await showcase.save();

    return NextResponse.json(
      {
        success: true,
        message: "زیربخش اضافه شد",
        data: showcase,
      },
      { status: 201 }
    );
  } catch (err: any) {
    console.error("Add subsection error:", err);
    return NextResponse.json(
      { success: false, message: "خطا در افزودن زیربخش" },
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
        { success: false, message: "از id ویترین استفاده کنید" },
        { status: 400 }
      );
    }

    const body = await req.json();
    try {
      await reorderSubsectionsSchema.validate(body, { abortEarly: false });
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

    const { orderedIds } = body as { orderedIds: string[] };
    const showcase = await Showcase.findById(param);
    if (!showcase) {
      return NextResponse.json(
        { success: false, message: "ویترین یافت نشد" },
        { status: 404 }
      );
    }

    const map = new Map(
      showcase.subsections.map((s: any) => [s._id.toString(), s])
    );

    const reordered = orderedIds
      .map((id, index) => {
        const sub: any = map.get(id);
        if (!sub) return null;
        sub.order = index;
        return sub;
      })
      .filter(Boolean);

    const remaining = showcase.subsections.filter(
      (s: any) => !orderedIds.includes(s._id.toString())
    );

    showcase.subsections = [...reordered, ...remaining] as any;
    await showcase.save();

    return NextResponse.json(
      {
        success: true,
        message: "ترتیب زیربخش‌ها به‌روز شد",
        data: showcase,
      },
      { status: 200 }
    );
  } catch (err: any) {
    console.error("Reorder subsections error:", err);
    return NextResponse.json(
      { success: false, message: "خطا در مرتب‌سازی زیربخش‌ها" },
      { status: 500 }
    );
  }
};