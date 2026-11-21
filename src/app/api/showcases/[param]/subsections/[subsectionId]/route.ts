import ConnectedDB from "@/lib/db";
import { authenticate } from "@/middlewares/auth";
import { Showcase } from "@/models/Index";
import { updateSubsectionSchema } from "@/validations/showcaseSchema";
import { Types } from "mongoose";
import { NextRequest, NextResponse } from "next/server";

const isObjectId = (v: string) => Types.ObjectId.isValid(v);

export async function PUT(
  req: NextRequest,
  {
    params,
  }: { params: Promise<{ param: string; subsectionId: string }> }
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

    const { param, subsectionId } = await params;
    if (!isObjectId(param) || !isObjectId(subsectionId)) {
      return NextResponse.json(
        { success: false, message: "شناسه نامعتبر است" },
        { status: 400 }
      );
    }

    const body = await req.json();
    try {
      await updateSubsectionSchema.validate(body, { abortEarly: false });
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

    const sub = showcase.subsections.id(subsectionId);
    if (!sub) {
      return NextResponse.json(
        { success: false, message: "زیربخش یافت نشد" },
        { status: 404 }
      );
    }

    if (body.title !== undefined) sub.title = body.title.trim();
    if (body.slug !== undefined) {
      const newSlug = String(body.slug).toLowerCase().trim();
      const dup = showcase.subsections.some(
        (s: any) => s._id.toString() !== subsectionId && s.slug === newSlug
      );
      if (dup) {
        return NextResponse.json(
          { success: false, message: "slug زیربخش تکراری است" },
          { status: 409 }
        );
      }
      sub.slug = newSlug;
    }
    if (body.mode !== undefined) sub.mode = body.mode;
    if (body.sortBy !== undefined) sub.sortBy = body.sortBy;
    if (body.limit !== undefined) sub.limit = body.limit;
    if (body.order !== undefined) sub.order = body.order;
    if (body.isActive !== undefined) sub.isActive = body.isActive;

    if (sub.mode === "auto" && !sub.sortBy) {
      return NextResponse.json(
        {
          success: false,
          message: "برای mode=auto مقدار sortBy الزامی است",
        },
        { status: 400 }
      );
    }

    await showcase.save();

    return NextResponse.json(
      {
        success: true,
        message: "زیربخش ویرایش شد",
        data: showcase,
      },
      { status: 200 }
    );
  } catch (err: any) {
    console.error("Update subsection error:", err);
    return NextResponse.json(
      { success: false, message: "خطا در ویرایش زیربخش" },
      { status: 500 }
    );
  }
};

export async function DELETE(
  req: NextRequest,
  {
    params,
  }: { params: Promise<{ param: string; subsectionId: string }> }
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

    const { param, subsectionId } = await params;
    if (!isObjectId(param) || !isObjectId(subsectionId)) {
      return NextResponse.json(
        { success: false, message: "شناسه نامعتبر است" },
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

    const sub = showcase.subsections.id(subsectionId);
    if (!sub) {
      return NextResponse.json(
        { success: false, message: "زیربخش یافت نشد" },
        { status: 404 }
      );
    }

    sub.deleteOne();
    await showcase.save();

    return NextResponse.json(
      {
        success: true,
        message: "زیربخش حذف شد",
        data: showcase,
      },
      { status: 200 }
    );
  } catch (err: any) {
    console.error("Delete subsection error:", err);
    return NextResponse.json(
      { success: false, message: "خطا در حذف زیربخش" },
      { status: 500 }
    );
  }
};