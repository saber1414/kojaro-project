import ConnectedDB from "@/lib/db";
import { authenticate } from "@/middlewares/auth";
import { Comment } from "@/models/Index";
import { replySchema } from "@/validations/commentSchema";
import { NextRequest, NextResponse } from "next/server";
import { Types } from "mongoose";
import { CommentStatus, CommentType } from "@/models/Comment";

const isValidObject = (value: string) => Types.ObjectId.isValid(value);

export async function POST(req: NextRequest, { params }: { params: Promise<{ param: string }> }) {
    try {
        await ConnectedDB();

        const user = await authenticate(req);

        if (!user) {
            return NextResponse.json({
                success: false,
                message: "برای ارسال دیدگاه وارد حساب کاربری خود شوید"
            }, { status: 401 })
        };

        const { param } = await params;
        if (!isValidObject(param)) {
            return NextResponse.json({
                success: false,
                message: "شناسه معتبر نیست"
            }, { status: 400 })
        }

        const body = await req.json();

        try {
            await replySchema.validate(body, { abortEarly: false })
        } catch (err: any) {
            return NextResponse.json({
                success: false,
                message: "اطلاعات وارد شده معتبر نیست"
            }, { status: 422 })
        };

        const { content, isSpoiler = false } = body;

        const parentComment = await Comment.findById(param);
        if (!parentComment) {
            return NextResponse.json({
                success: false,
                message: "دیدگاه یافت نشد"
            }, { status: 404 })
        };

        if (parentComment.status === CommentStatus.REJECTED) {
            return NextResponse.json({
                success: false,
                message: "امکان پاسخ به دیدگاه رد شده وجود ندارد"
            }, { status: 400 });
        };


        const reply = await Comment.create({
            content: content.trim(),
            author: user._id,
            type: CommentType.COMMENT,
            status: CommentStatus.APPROVED,
            article: parentComment.article,
            parentComment: parentComment._id,
            isSpoiler,
            isAnswer: false,
            approvedBy: user._id,
            approvedAt: new Date(),
        });

        await Comment.findByIdAndUpdate(parentComment._id, {
            $push: { replies: reply._id },
            isAnswer: true
        });

        const populated = await Comment.findById(reply._id)
            .populate("author", "fullname username role image")
            .populate("parentComment", "content author")
            .lean();

        return NextResponse.json({
            success: true,
            message: "پاسخ باموفقیت ثبت شد",
            data: populated
        }, { status: 201 })
    } catch (err: any) {
        console.log("Error Answer Comment =>", err);
        return NextResponse.json({
            success: false,
            messagge: "خطا در ارسال پاسخ"
        }, { status: 500 })
    }
};