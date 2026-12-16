import ConnectedDB from "@/lib/db";
import { Follow } from "@/models/Index";
import { NextRequest, NextResponse } from "next/server";
import { Types } from "mongoose";
import { FOLLOW_TARGET_TYPES } from "@/utils/follow";

export async function GET(req: NextRequest) {
  try {
    await ConnectedDB();

    const { searchParams } = new URL(req.url);
    const targetType = searchParams.get("targetType");
    const targetId = searchParams.get("targetId");

    if (
      !targetId ||
      !targetType ||
      !FOLLOW_TARGET_TYPES.includes(targetType as any) ||
      !Types.ObjectId.isValid(targetId)
    ) {
      return NextResponse.json(
        { success: false, message: "پارامترها معتبر نیستند" },
        { status: 400 }
      );
    }

    const count = await Follow.countDocuments({ targetType, targetId });

    return NextResponse.json(
      {
        success: true,
        data: { count },
      },
      { status: 200 }
    );
  } catch (err: unknown) {
    console.error("Error Count Follow =>", err);
    return NextResponse.json(
      { success: false, message: "خطا در شمارش" },
      { status: 500 }
    );
  }
};