import ConnectedDB from "@/lib/db";
import { authenticate } from "@/middlewares/auth";
import { Article, Showcase } from "@/models/Index";
import { addArticleToShowcaseSchema, removeArticleFromShowcaseSchema, reorderShowcaseArticlesSchema, } from "@/validations/showcaseSchema";
import { Types } from "mongoose";
import { NextRequest, NextResponse } from "next/server";

const isObjectId = (v: string) => Types.ObjectId.isValid(v);

export async function POST(
    req: NextRequest,
    { params }: { params: Promise<{ param: string }> }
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

        const { param } = await params;
        if (!isObjectId(param)) {
            return NextResponse.json(
                { success: false, message: "از id ویترین استفاده کنید" },
                { status: 400 }
            );
        };

        const body = await req.json();
        try {
            await addArticleToShowcaseSchema.validate(body, { abortEarly: false });
        } catch (err: any) {
            return NextResponse.json(
                {
                    success: false,
                    message: "اطلاعات معتبر نیست",
                    errors: err.errors,
                },
                { status: 400 }
            );
        };

        const { articleId, order, subsectionId } = body;
        if (!isObjectId(articleId)) {
            return NextResponse.json(
                { success: false, message: "شناسه مقاله نامعتبر است" },
                { status: 400 }
            );
        };

        const showcase = await Showcase.findById(param);
        if (!showcase) {
            return NextResponse.json(
                { success: false, message: "ویترین یافت نشد" },
                { status: 404 }
            );
        };

        const article = await Article.findById(articleId).select("_id");
        if (!article) {
            return NextResponse.json(
                { success: false, message: "مقاله یافت نشد" },
                { status: 404 }
            );
        };

        if (subsectionId) {
            const sub = showcase.subsections.id(subsectionId);
            if (!sub) {
                return NextResponse.json(
                    { success: false, message: "زیربخش یافت نشد" },
                    { status: 404 }
                );
            }
            if (sub.mode === "auto") {
                return NextResponse.json(
                    {
                        success: false,
                        message: "به زیربخش خودکار نمی‌توان مقاله دستی اضافه کرد",
                    },
                    { status: 400 }
                );
            }
            if (sub.articles.some((a: any) => a.article.toString() === articleId)) {
                return NextResponse.json(
                    { success: false, message: "مقاله قبلاً در زیربخش است" },
                    { status: 409 }
                );
            }
            const nextOrder =
                typeof order === "number"
                    ? order
                    : sub.articles.length
                        ? Math.max(...sub.articles.map((a: any) => a.order)) + 1
                        : 0;
            sub.articles.push({ article: article._id, order: nextOrder });
        } else {
            if (showcase.articles.some((a: any) => a.article.toString() === articleId)) {
                return NextResponse.json(
                    { success: false, message: "مقاله قبلاً در ویترین است" },
                    { status: 409 }
                );
            }
            const nextOrder =
                typeof order === "number"
                    ? order
                    : showcase.articles.length
                        ? Math.max(...showcase.articles.map((a: any) => a.order)) + 1
                        : 0;
            showcase.articles.push({ article: article._id, order: nextOrder });
        };

        await showcase.save();

        return NextResponse.json(
            {
                success: true,
                message: "مقاله اضافه شد",
                data: showcase,
            },
            { status: 200 }
        );
    } catch (err: any) {
        console.error("Add article error:", err);
        return NextResponse.json(
            { success: false, message: "خطا در افزودن مقاله" },
            { status: 500 }
        );
    }
};

export async function PUT(
    req: NextRequest,
    { params }: { params: Promise<{ param: string }> }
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

        const { param } = await params;
        if (!isObjectId(param)) {
            return NextResponse.json(
                { success: false, message: "از id ویترین استفاده کنید" },
                { status: 400 }
            );
        }

        const body = await req.json();
        try {
            await reorderShowcaseArticlesSchema.validate(body, {
                abortEarly: false,
            });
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

        const { orderedIds, subsectionId } = body as {
            orderedIds: string[];
            subsectionId?: string;
        };

        const showcase = await Showcase.findById(param);
        if (!showcase) {
            return NextResponse.json(
                { success: false, message: "ویترین یافت نشد" },
                { status: 404 }
            );
        }

        if (subsectionId) {
            const sub = showcase.subsections.id(subsectionId);
            if (!sub) {
                return NextResponse.json(
                    { success: false, message: "زیربخش یافت نشد" },
                    { status: 404 }
                );
            }
            const map = new Map(
                sub.articles.map((a: any) => [a.article.toString(), a])
            );
            sub.articles = orderedIds
                .filter((id) => map.has(id))
                .map((id, index) => ({
                    article: map.get(id)!,
                    order: index,
                }));
        } else {
            const map = new Map(
                showcase.articles.map((a: any) => [a.article.toString(), a])
            );
            showcase.articles = orderedIds
                .filter((id) => map.has(id))
                .map((id, index) => ({
                    article: map.get(id)!,
                    order: index,
                }));
        }

        await showcase.save();

        return NextResponse.json(
            {
                success: true,
                message: "ترتیب مقالات به‌روز شد",
                data: showcase,
            },
            { status: 200 }
        );
    } catch (err: any) {
        console.error("Reorder articles error:", err);
        return NextResponse.json(
            { success: false, message: "خطا در مرتب‌سازی" },
            { status: 500 }
        );
    }
};

export async function DELETE(
    req: NextRequest,
    { params }: { params: Promise<{ param: string }> }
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

        const { param } = await params;
        if (!isObjectId(param)) {
            return NextResponse.json(
                { success: false, message: "از id ویترین استفاده کنید" },
                { status: 400 }
            );
        }

        const body = await req.json();
        try {
            await removeArticleFromShowcaseSchema.validate(body, {
                abortEarly: false,
            });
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

        const { articleId, subsectionId } = body;
        if (!isObjectId(articleId)) {
            return NextResponse.json(
                { success: false, message: "شناسه مقاله نامعتبر است" },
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

        if (subsectionId) {
            const sub = showcase.subsections.id(subsectionId);
            if (!sub) {
                return NextResponse.json(
                    { success: false, message: "زیربخش یافت نشد" },
                    { status: 404 }
                );
            }
            sub.articles = sub.articles.filter(
                (a: any) => a.article.toString() !== articleId
            );
        } else {
            showcase.articles = showcase.articles.filter(
                (a: any) => a.article.toString() !== articleId
            );
        }

        await showcase.save();

        return NextResponse.json(
            {
                success: true,
                message: "مقاله از ویترین حذف شد",
                data: showcase,
            },
            { status: 200 }
        );
    } catch (err: any) {
        console.error("Remove article error:", err);
        return NextResponse.json(
            { success: false, message: "خطا در حذف مقاله" },
            { status: 500 }
        );
    }
};