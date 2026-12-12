import ConnectedDB from "@/lib/db";
import { authenticate } from "@/middlewares/auth";
import { Article, Bookmark } from "@/models/Index";
import { updatedBookmarkSchema } from "@/validations/bookmarkSchema";
import { Types } from "mongoose";
import { NextRequest, NextResponse } from "next/server";

const isObjectId = (value: string) => Types.ObjectId.isValid(value);

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
        await ConnectedDB();

        const user = await authenticate(req);
        if (!user) {
            return NextResponse.json(
                { success: false, message: "وارد حساب کاربری خود شوید" },
                { status: 401 }
            );
        };

        const { id } = await params;
        if (!isObjectId(id)) {
            return NextResponse.json(
                { success: false, message: "شناسه معتبر نیست" },
                { status: 400 }
            );
        };

        const bookmark = await Bookmark.findOne({ _id: id, user: user._id });
        if (!bookmark) {
            return NextResponse.json(
                { success: false, message: "لیست بوکمارک یافت نشد" },
                { status: 404 }
            );
        };

        const body = await req.json();
        const { note, articles, isActive } = body;

        const query: any = {};

        if (note !== undefined) query.note = note.trim();
        if (articles !== undefined) query.articles = articles;
        if (typeof isActive === "boolean") query.isActive = isActive;

        if (query.note) {
            const existing = await Bookmark.findOne({
                user: user._id,
                note: query.note,
                _id: { $ne: id },
            });
            if (existing) {
                return NextResponse.json(
                    { success: false, message: "این عنوان قبلاً استفاده شده" },
                    { status: 409 }
                );
            }
        };

        if (query.articles && Array.isArray(query.articles) && query.articles.length > 0) {
            const foundCount = await Article.countDocuments({ _id: { $in: query.articles } });
            if (foundCount !== query.articles.length) {
                return NextResponse.json(
                    { success: false, message: "یک یا چند مقاله یافت نشد" },
                    { status: 404 }
                );
            }
        };

        try {
            await updatedBookmarkSchema.validate({
                note: query.note ?? bookmark.note,
                articles: query.articles ?? bookmark.articles,
            }, { abortEarly: false });
        } catch (err: any) {
            return NextResponse.json(
                { success: false, message: "اطلاعات وارد شده معتبر نیست", errors: err.errors },
                { status: 400 }
            );
        };

        const updateData = await Bookmark.findOneAndUpdate(
            { _id: id, user: user._id },
            query,
            { new: true }
        )
            .select("-__v")
            .lean();

        return NextResponse.json(
            { success: true, message: "لیست بوکمارک ویرایش شد", data: updateData },
            { status: 200 }
        );
    } catch (err: any) {
        console.log("Error Update Bookmark List =>", err);
        return NextResponse.json(
            { success: false, message: "خطا در ویرایش لیست بوکمارک", errors: err },
            { status: 500 }
        );
    }
};

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
        await ConnectedDB();

        const user = await authenticate(req);
        if (!user) {
            return NextResponse.json(
                { success: false, message: "وارد حساب کاربری خود شوید" },
                { status: 401 }
            );
        }

        const { id } = await params;
        if (!isObjectId(id)) {
            return NextResponse.json(
                { success: false, message: "شناسه معتبر نیست" },
                { status: 400 }
            );
        };

        const deleted = await Bookmark.findOneAndDelete({ _id: id, user: user._id });

        if (!deleted) {
            return NextResponse.json(
                { success: false, message: "لیست بوکمارک یافت نشد" },
                { status: 404 }
            );
        };

        return NextResponse.json(
            { success: true, message: "لیست بوکمارک حذف شد" },
            { status: 200 }
        );
    } catch (err: any) {
        console.log("Error Delete Bookmark List =>", err);
        return NextResponse.json(
            { success: false, message: "خطا در حذف لیست بوکمارک", errors: err },
            { status: 500 }
        );
    }
};