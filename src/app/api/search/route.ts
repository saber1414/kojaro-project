import ConnectedDB from "@/lib/db";
import { Article, ArticleCategory } from "@/models/Index";
import { NextRequest, NextResponse } from "next/server";

const escapeRegex = (str: string) => str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export async function GET(req: NextRequest) {
    try {
        await ConnectedDB();

        const { searchParams } = new URL(req.url);
        const rawQ = searchParams.get("q")?.trim() || "";
        const limit = Math.min(
            20,
            Math.max(1, parseInt(searchParams.get("limit") || "6", 10))
        );

        if (rawQ.length < 2) {
            return NextResponse.json({
                success: true,
                data: { articles: [], categories: [], total: 0 }
            }, { status: 200 })
        };

        const safeQ = escapeRegex(rawQ);
        const regex = new RegExp(safeQ, "i");

        const [articles, articleCategory, articleTotal, categoryTotal] = await Promise.all([
            Article.find({
                status: "published",
                $or: [
                    { title: regex },
                    { slug: regex },
                    { excerpt: regex },
                    { tags: regex },
                ],
            })
                .select("title slug coverImage excerpt readingTime publishedAt articleCategory")
                .populate("articleCategory", "name slug")
                .sort({ publishedAt: -1, views: -1 })
                .limit(limit)
                .lean(),

            ArticleCategory.find({
                $or: [{ name: regex, slug: regex }]
            })
                .select("name slug")
                .limit(limit)
                .lean(),

            Article.countDocuments({
                $or: [
                    { title: regex },
                    { slug: regex },
                    { excerpt: regex },
                    { tags: regex },
                ]
            }),

            ArticleCategory.countDocuments({
                $or: [{ name: regex }, { slug: regex }]
            })
        ]);

        return NextResponse.json({
            success: true,
            data: {
                articles,
                articleCategory,
                total: articleTotal + categoryTotal,
                articleTotal,
                categoryTotal,
                query: rawQ,
            }
        }, { status: 200 })

    } catch (err: any) {
        console.log("Err =>", err);
        return NextResponse.json({
            success: false,
            message: "خطا در جستوجو"
        })
    }
};