import ConnectedDB from "@/lib/db";
import { authenticate } from "@/middlewares/auth";
import { Article, Bookmark } from "@/models/Index";
import { bookmarkSchema } from "@/validations/bookmarkSchema";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
    try {
        await ConnectedDB();

        const user = await authenticate(req);
        if (!user) {
            return NextResponse.json(
                { success: false, message: "وارد حساب کاربری خود شوید" },
                { status: 401 }
            );
        }

        const { searchParams } = new URL(req.url);
        const includeInactive = searchParams.get("includeInactive") === "true";

        const filter: any = { user: user._id };
        if (!includeInactive) filter.isActive = true;

        const bookmarks = await Bookmark.find(filter)
            .populate("user", "fullname username image")
            .populate("articles", "title slug coverImage excerpt readingTime publishedAt")
            .select("-__v")
            .sort({ createdAt: -1 })
            .lean();

        const data = bookmarks.map((bookmark) => ({
            ...bookmark,
            articlesCount: bookmark.articles?.length || 0,
        }));

        return NextResponse.json({ success: true, data }, { status: 200 });
    } catch (err: any) {
        console.log("Error Response Bookmark =>", err);
        return NextResponse.json(
            { success: false, message: "خطا در دریافت بوکمارک ها", errors: err },
            { status: 500 }
        );
    }
}

export async function POST(req: NextRequest) {
    try {
        await ConnectedDB();

        const user = await authenticate(req);
        if (!user) {
            return NextResponse.json(
                { success: false, message: "وارد حساب کاربری خود شوید" },
                { status: 401 }
            );
        }

        const body = await req.json();

        try {
            await bookmarkSchema.validate(body, { abortEarly: false });
        } catch (err: any) {
            return NextResponse.json(
                { success: false, message: "اطلاعات معتبر نیست", errors: err.errors },
                { status: 400 }
            );
        };

        const { note, articles = [] } = body;
        const trimmedNote = note.trim();

        const existing = await Bookmark.findOne({
            user: user._id,
            note: trimmedNote,
        });
        if (existing) {
            return NextResponse.json(
                { success: false, message: "این عنوان قبلا انتخاب شده است" },
                { status: 409 }
            );
        };

        if (articles.length > 0) {
            const foundCount = await Article.countDocuments({
                _id: { $in: articles },
            });
            if (foundCount !== articles.length) {
                return NextResponse.json(
                    { success: false, message: "یک یا چند مقاله یافت نشد" },
                    { status: 404 }
                );
            }
        };

        const data = await Bookmark.create({
            user: user._id,
            note: trimmedNote,
            articles,
            isActive: true,
        });

        return NextResponse.json(
            {
                success: true,
                message: "لیست بوکمارک باموفقیت ساخته شد",
                data,
            },
            { status: 201 }
        );
    } catch (err: any) {
        console.log("Error Create Bookmark =>", err);
        return NextResponse.json(
            { success: false, message: "خطا در ایجاد لیست بوکمارک", errors: err },
            { status: 500 }
        );
    }
};