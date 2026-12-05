import ConnectedDB from "@/lib/db";
import { Follow, User, Category } from "@/models/Index";
import { authenticate } from "@/middlewares/auth";
import { followSchema } from "@/validations/followSchema";
import { NextRequest, NextResponse } from "next/server";
import * as yup from "yup";
import { FollowTargetType } from "@/utils/follow";

export async function POST(req: NextRequest) {
    try {
        await ConnectedDB();

        const user = await authenticate(req);
        if (!user) {
            return NextResponse.json(
                { success: false, message: "لطفا وارد حساب کاربری خود شوید" },
                { status: 401 }
            );
        }

        const body = await req.json();

        let data: { targetType: FollowTargetType; targetId: string };
        try {
            data = await followSchema.validate(body, { abortEarly: false, stripUnknown: true });
        } catch (err) {
            if (err instanceof yup.ValidationError) {
                return NextResponse.json(
                    {
                        success: false,
                        message: "داده‌های ورودی نامعتبر است",
                        errors: err.errors
                    },
                    { status: 400 }
                );
            }
            throw err;
        }

        const { targetType, targetId } = data;

        if (targetType === "User" && targetId === user._id.toString()) {
            return NextResponse.json(
                { success: false, message: "نمی توانید خودتان را دنبال کنید" },
                { status: 400 }
            );
        };

        const targetExists = targetType === "User"
            ? await User.exists({ _id: targetId })
            : await Category.exists({ _id: targetId });

        if (!targetExists) {
            return NextResponse.json(
                {
                    success: false,
                    message: targetType === "User" ? "نویسنده یافت نشد" : "دسته بندی یافت نشد",
                },
                { status: 404 }
            );
        };

        try {
            const follow = await Follow.create({
                user: user._id,
                targetType,
                targetId,
            });

            return NextResponse.json(
                {
                    success: true,
                    message: targetType === "User" ? "نویسنده دنبال شد" : "دسته بندی دنبال شد",
                    data: follow,
                },
                { status: 201 }
            );
        } catch (err: unknown) {
            if (typeof err === "object" && err && (err as any).code === 11000) {
                return NextResponse.json(
                    { success: false, message: "قبلا این مورد را دنبال کرده اید" },
                    { status: 409 }
                );
            }
            throw err;
        }
    } catch (err: unknown) {
        console.error("Error Follow =>", err);
        return NextResponse.json(
            { success: false, message: "خطا در دنبال کردن" },
            { status: 500 }
        );
    }
}

export async function DELETE(req: NextRequest) {
    try {
        await ConnectedDB();

        const user = await authenticate(req);
        if (!user) {
            return NextResponse.json({
                success: false,
                message: "لطفا وارد حساب کاربری خود شوید"
            }, { status: 401 })
        };

        const body = await req.json();
        await followSchema.validate(body, { abortEarly: false });

        const { targetId, targetType } = body;


        const unfollow = await Follow.findOneAndDelete({
            user: user._id,
            targetType,
            targetId,
        });

        if (!unfollow) {
            return NextResponse.json({
                success: false,
                message: "این مورد را دنبال نکرده اید"
            }, { status: 404 })
        };

        return NextResponse.json({
            success: true,
            message: "آنفاو انجام شد",
        }, { status: 200 })

    } catch (err: any) {
        console.log("Error unfollow =>", err);
        return NextResponse.json({
            success: false,
            message: "خطا در آنفالو"
        }, { status: 500 })
    }
};