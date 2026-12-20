import ConnectedDB from "@/lib/db";
import { Follow, User, Category, Article } from "@/models/Index";
import { authenticate } from "@/middlewares/auth";
import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
    try {
        await ConnectedDB();

        const user = await authenticate(req);
        if (!user) {
            return NextResponse.json(
                { success: false, message: "لطفاً وارد حساب کاربری خود شوید" },
                { status: 401 }
            );
        }

        const { searchParams } = new URL(req.url);
        const page = Math.max(1, parseInt(searchParams.get("page") || "1", 10));
        const limit = Math.min(50, parseInt(searchParams.get("limit") || "10", 10));
        const skip = (page - 1) * limit;

        const follows = await Follow.find({ user: user._id })
            .select("targetType targetId")
            .lean();

        if (follows.length === 0) {
            return NextResponse.json(
                {
                    success: true,
                    data: {
                        articles: [],
                        pagination: { total: 0, page, limit, totalPages: 1, hasNextPage: false, hasPrevPage: false },
                    },
                },
                { status: 200 }
            );
        }

        const categoryIds: any[] = [];
        const authorIds: any[] = [];

        const categoryFollows = follows.filter(
            (f) => f.targetType === "Category" || f.targetType === "category"
        );
        const userFollows = follows.filter(
            (f) => f.targetType === "User" || f.targetType === "author"
        );

        const collectDescendants = async (parentId: any): Promise<any[]> => {
            const children = await Category.find({ parentId }).select("_id").lean();
            const ids: any[] = [];
            for (const child of children) {
                ids.push(child._id);
                const grand = await collectDescendants(child._id);
                ids.push(...grand);
            }
            return ids;
        };

        for (const follow of categoryFollows) {
            categoryIds.push(follow.targetId);
            const descendants = await collectDescendants(follow.targetId);
            categoryIds.push(...descendants);
        };

        for (const follow of userFollows) {
            authorIds.push(follow.targetId);
        };

        const orConditions: any[] = [];

        if (categoryIds.length > 0) {
            orConditions.push(
                { categories: { $in: categoryIds } },
                { articleCategory: { $in: categoryIds } }
            );
        };

        if (authorIds.length > 0) {
            orConditions.push({ author: { $in: authorIds } });
        };

        if (orConditions.length === 0) {
            return NextResponse.json(
                {
                    success: true,
                    data: {
                        articles: [],
                        pagination: { total: 0, page, limit, totalPages: 1, hasNextPage: false, hasPrevPage: false },
                    },
                },
                { status: 200 }
            );
        };

        const query: any = {
            status: "published",
            $or: orConditions,
        };

        const [total, articles] = await Promise.all([
            Article.countDocuments(query),
            Article.find(query)
                .populate("categories", "name slug icon")
                .populate("author", "fullname username image")
                .select("-__v -content")
                .sort({ publishedAt: -1, createdAt: -1 })
                .skip(skip)
                .limit(limit)
                .lean(),
        ]);

        return NextResponse.json(
            {
                success: true,
                data: {
                    articles,
                    pagination: {
                        total, page, limit,
                        totalPages: Math.ceil(total / limit) || 1,
                        hasNextPage: page * limit < total,
                        hasPrevPage: page > 1,
                    },
                },
            },
            { status: 200 }
        );
    } catch (err) {
        console.error("Error Follow Feed =>", err);
        return NextResponse.json(
            { success: false, message: "خطا در دریافت فید" },
            { status: 500 }
        );
    }
};