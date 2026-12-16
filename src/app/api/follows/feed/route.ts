import ConnectedDB from "@/lib/db";
import { Follow, Article } from "@/models/Index";
import { authenticate } from "@/middlewares/auth";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  try {
    await ConnectedDB();

    const user = await authenticate(req);
    if (!user) {
      return NextResponse.json(
        { success: false, message: "لطفا وارد حساب کاربری خود شوید" },
        { status: 401 }
      );
    }

    const { searchParams } = new URL(req.url);
    const page = Math.max(1, parseInt(searchParams.get("page") || "1", 10));
    const limit = Math.min(
      50,
      Math.max(1, parseInt(searchParams.get("limit") || "10", 10))
    );
    const skip = (page - 1) * limit;

    const follows = await Follow.find({ user: user._id }).lean();

    const authorIds = follows
      .filter((f) => f.targetType === "User")
      .map((f) => f.targetId);

    const categoryIds = follows
      .filter((f) => f.targetType === "Category")
      .map((f) => f.targetId);

    if (authorIds.length === 0 && categoryIds.length === 0) {
      return NextResponse.json(
        {
          success: true,
          data: {
            articles: [],
            pagination: {
              total: 0,
              page,
              limit,
              totalPages: 0,
              hasNextPage: false,
              hasPrevPage: false,
            },
          },
        },
        { status: 200 }
      );
    }

    const orConditions: any[] = [];
    if (authorIds.length) {
      orConditions.push({ author: { $in: authorIds } });
    };
    if (categoryIds.length) {
      orConditions.push({ categories: { $in: categoryIds } });
    };

    const filter = {
      status: "published",
      $or: orConditions,
    };

    const [articles, total] = await Promise.all([
      Article.find(filter)
        .sort({ publishedAt: -1, createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .populate("author", "fullname username image")
        .populate("categories", "name slug icon")
        .select("-content -__v")
        .lean(),
      Article.countDocuments(filter),
    ]);

    const totalPages = Math.ceil(total / limit) || 0;

    return NextResponse.json(
      {
        success: true,
        data: {
          articles,
          pagination: {
            page,
            limit,
            total,
            totalPages,
            hasNextPage: page * limit < total,
            hasPrevPage: page > 1,
          },
        },
      },
      { status: 200 }
    );
  } catch (err: unknown) {
    console.error("Error Feed Follow =>", err);
    return NextResponse.json(
      { success: false, message: "خطا در دریافت فید" },
      { status: 500 }
    );
  }
};