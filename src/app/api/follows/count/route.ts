import ConnectedDB from "@/lib/db";
import { Follow } from "@/models/Index";
import { NextRequest, NextResponse } from "next/server";
import { Types } from "mongoose";

export async function GET(req: NextRequest) {
    try {
        await ConnectedDB();

        const { searchParams } = new URL(req.url);
        const targetId = searchParams.get("targetId")?.trim() || "";
        const targetType = searchParams.get("targetType")?.trim() || "";

        if (!Types.ObjectId.isValid(targetId)) {
            return NextResponse.json(
                { success: false, message: "شناسه هدف معتبر نیست" },
                { status: 400 }
            );
        };

        if (!["User", "Category"].includes(targetType)) {
            return NextResponse.json(
                { success: false, message: "نوع هدف باید User یا Category باشد" },
                { status: 400 }
            );
        };

        const count = await Follow.countDocuments({ targetId, targetType });

        return NextResponse.json(
            {
                success: true,
                data: {
                    count,
                    targetId,
                    targetType,
                },
            },
            { status: 200 }
        );
    } catch (err: any) {
        console.error("Error Follow Count =>", err);
        return NextResponse.json(
            { success: false, message: "خطا در دریافت تعداد دنبال‌کنندگان" },
            { status: 500 }
        );
    }
};