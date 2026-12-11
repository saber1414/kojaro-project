import ConnectedDB from "@/lib/db";
import { authenticate } from "@/middlewares/auth";
import { Article, Comment } from "@/models/Index";
import { CommentStatus } from "@/models/Comment";
import { moderateCommentSchema } from "@/validations/commentSchema";
import { Types } from "mongoose";
import { NextRequest, NextResponse } from "next/server";

const isValidObject = (value: string) => Types.ObjectId.isValid(value);

export async function PUT(req: NextRequest,{ params }: { params: Promise<{ param: string }> }) {
  try {
    await ConnectedDB();

    const { param } = await params;

    if (!isValidObject(param)) {
      return NextResponse.json(
        { success: false, message: "شناسه معتبر نیست" },
        { status: 400 }
      );
    };

    const user = await authenticate(req);
    if (!user) {
      return NextResponse.json(
        { success: false, message: "وارد حساب خود شوید" },
        { status: 401 }
      );
    };

    const body = await req.json();

    try {
      await moderateCommentSchema.validate(body, { abortEarly: false });
    } catch (err: any) {
      return NextResponse.json(
        {
          success: false,
          message: "اطلاعات وارد شده معتبر نیست",
          errors: err.errors,
        },
        { status: 400 }
      );
    };

    const comment = await Comment.findById(param);
    if (!comment || comment.isDeleted) {
      return NextResponse.json(
        { success: false, message: "دیدگاه یافت نشد" },
        { status: 404 }
      );
    };

    const article = await Article.findById(comment.article).select("author");
    if (!article) {
      return NextResponse.json(
        { success: false, message: "مقالهٔ مرتبط یافت نشد" },
        { status: 404 }
      );
    };

    const isAdmin = user.role === "admin";
    const isArticleAuthor = article.author.toString() === user._id.toString();

    if (!isAdmin && !isArticleAuthor) {
      return NextResponse.json(
        {
          success: false,
          message: "فقط مدیر یا نویسندهٔ مقاله مجاز به تایید/رد دیدگاه هستند",
        },
        { status: 403 }
      );
    };

    const { status, rejectReason } = body as {
      status: CommentStatus;
      rejectReason?: string;
    };

    comment.status = status;

    if (status === CommentStatus.APPROVED) {
      comment.approvedBy = user._id;
      comment.approvedAt = new Date();
      comment.rejectedBy = undefined;
      comment.rejectedAt = undefined;
      comment.rejectReason = undefined;
    } else {
      comment.rejectedBy = user._id;
      comment.rejectedAt = new Date();
      comment.rejectReason = rejectReason || undefined;
      comment.approvedBy = undefined;
      comment.approvedAt = undefined;
    };

    await comment.save();

    const populated = await Comment.findById(param)
      .populate("author", "fullname username image")
      .populate("approvedBy", "fullname username image")
      .populate("rejectedBy", "fullname username image")
      .lean();

    const message =
      status === CommentStatus.APPROVED
        ? "دیدگاه تایید شد"
        : status === CommentStatus.SPAM
          ? "دیدگاه به عنوان اسپم علامت‌گذاری شد"
          : "دیدگاه رد شد";

    return NextResponse.json(
      {
        success: true,
        message,
        data: populated,
      },
      { status: 200 }
    );
  } catch (err: any) {
    console.log("Error Comment Status =>", err);
    return NextResponse.json(
      {
        success: false,
        message: "خطا در تایید | رد دیدگاه",
      },
      { status: 500 }
    );
  }
};