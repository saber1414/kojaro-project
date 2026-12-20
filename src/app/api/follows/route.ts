import ConnectedDB from "@/lib/db";
import { Follow, User, Category } from "@/models/Index";
import { authenticate } from "@/middlewares/auth";
import { NextRequest, NextResponse } from "next/server";
import { followSchema } from "@/validations/followSchema";

export async function POST(req: NextRequest) {
    try {
        await ConnectedDB();

        const user = await authenticate(req);
        if (!user) {
            return NextResponse.json({
                success: false,
                message: "خطا در دنبال کردن"
            }, { status: 401 })
        };

        const body = await req.json();

        const { targetId, targetType } = body;

        try {
            await followSchema.validate(body, { abortEarly: false })
        } catch {
            return NextResponse.json({
                success: false,
                message: "داده های ورودی معتبر نیست"
            }, { status: 400 })
        };

        if (targetType === "User" && targetId === user._id.toString()) {
            return NextResponse.json({
                success: false,
                message: "شما نمی توانید خودتان را دنبال کنید"
            }, { status: 400 })
        };

        const targetExists = targetType === "User"
            ? await User.exists({ _id: targetId })
            : await Category.exists({ _id: targetId });

        if (!targetExists) {
            return NextResponse.json({
                success: false,
                message: targetType === "User" ? "نویسنده یافت نشد" : "دسته‌بندی یافت نشد"
            }, { status: 404 })
        };

        const following = await Follow.create({
            user: user._id,
            targetType,
            targetId
        });

        return NextResponse.json({
            success: true,
            message: `${targetType === "User" ? "کاربر دنبال شد" : "دسته بندی دنبال شد"}`,
            data: following
        }, { status: 201 })
    } catch (err: any) {
        return NextResponse.json({
            success: false,
            message: "خطا در دنبال کردن"
        }, { status: 500 })
    }
};

export async function DELETE(req: NextRequest) {
    try {
        await ConnectedDB();

        const user = await authenticate(req);
        if (!user) {
            return NextResponse.json({
                success: false,
                message: "لطفاً وارد حساب کاربری خود شوید"
            }, { status: 401 })
        };

        const body = await req.json();

        const { targetType, targetId } = body;

        try {
            await followSchema.validate(body, { abortEarly: false })
        } catch {
            return NextResponse.json({
                success: false,
                message: "داده های ورودی معتبر نمی باشد"
            }, { status: 400 })
        };

        const deleted = await Follow.findOneAndDelete({
            user: user._id,
            targetType,
            targetId
        });

        if (!deleted) {
            return NextResponse.json({
                success: false,
                message: `${targetType === "User"
                    ? "شما این نویسنده را دنبال نکرده اید"
                    : "شما این دسته بندی را دنبال نکرده اید"}`
            }, { status: 404 })
        };

        return NextResponse.json({
            success: true,
            message: targetType === "User"
                ? "لغو دنبال کردن کاربر انجام شد"
                : "لغو دنبال کردن دسته انجام شد",
            data: deleted,
        }, { status: 200 })
    } catch (err) {
        return NextResponse.json({
            success: false,
            message: "خطا در لغو دنبال کردن"
        }, { status: 500 })
    }
};