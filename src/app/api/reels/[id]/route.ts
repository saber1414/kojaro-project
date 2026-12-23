import ConnectedDB from "@/lib/db";
import { authenticate } from "@/middlewares/auth";
import { Reels } from "@/models/Index";
import { updatedReelsShcema } from "@/validations/reelsSchema";
import { NextRequest, NextResponse } from "next/server";
import path from "path";
import fs from "fs/promises";
import { v4 as uuidv4 } from "uuid";
import { Types } from "mongoose";

export const isObjectId = (value: string) => Types.ObjectId.isValid(value);

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
        await ConnectedDB();

        const user = await authenticate(req);
        if (!user || !["admin", "author"].includes(user.role)) {
            return NextResponse.json(
                { success: false, message: "نقش شما معتبر نیست" },
                { status: 401 }
            );
        };

        const { id } = await params;

        if (!isObjectId(id)) {
            return NextResponse.json(
                { success: false, message: "برای ویرایش از id استفاده کنید" },
                { status: 400 }
            );
        };

        const item = await Reels.findById(id);
        if (!item) {
            return NextResponse.json(
                { success: false, message: "ریلز یافت نشد" },
                { status: 404 }
            );
        };

        if (user.role !== "admin" && item.user.toString() !== user._id.toString()) {
            return NextResponse.json(
                { success: false, message: "شما فقط می‌توانید ریلزهای خودتان را ویرایش کنید" },
                { status: 403 }
            );
        };

        const formData = await req.formData();

        const updated: any = {};
        const title = formData.get("title") as string | null;
        const reels = formData.get("reels") as File | null;
        const poster = formData.get("poster") as File | null;
        const removeReel = formData.get("removeReel") === "true";
        const removePoster = formData.get("removePoster") === "true";

        if (removeReel) {
            if (item.reels) {
                const oldPath = path.join(process.cwd(), "public", item.reels);
                await fs.unlink(oldPath).catch(() => { });
            }
            updated.reels = null;
        };

        if (removePoster) {
            if (item.poster) {
                const oldPosterPath = path.join(process.cwd(), "public", item.poster);
                await fs.unlink(oldPosterPath).catch(() => { });
            }
            updated.poster = null;
        }

        if (title) updated.title = title.trim();

        if (reels && reels.size > 0) {
            const allowedTypes = [
                "video/mp4",
                "video/webm",
                "video/ogg",
                "video/quicktime",
                "video/x-matroska",
            ];

            if (!allowedTypes.includes(reels.type)) {
                return NextResponse.json(
                    { success: false, message: "فرمت انتخابی پشتیبانی نمی‌شود" },
                    { status: 422 }
                );
            }

            if (reels.size > 100 * 1024 * 1024) {
                return NextResponse.json(
                    { success: false, message: "حجم ریلز نباید بیشتر از ۱۰۰ مگابایت باشد" },
                    { status: 422 }
                );
            }

            if (item.reels) {
                const oldPath = path.join(process.cwd(), "public", item.reels);
                await fs.unlink(oldPath).catch(() => { });
            }

            const ext = path.extname(reels.name);
            const filename = `${uuidv4()}${ext}`;
            const uploadDir = path.join(process.cwd(), "public", "uploads", "reels");

            await fs.mkdir(uploadDir, { recursive: true });

            const fullPatch = path.join(uploadDir, filename);
            await fs.writeFile(fullPatch, Buffer.from(await reels.arrayBuffer()));

            updated.reels = `/uploads/reels/${filename}`;
        };

        if (poster && poster.size > 0) {
            const allowedTypes = [
                "image/png",
                "image/webp",
                "image/jpeg",
                "image/jpg",
                "image/svg+xml",
                "image/gif",
            ];

            if (!allowedTypes.includes(poster.type)) {
                return NextResponse.json(
                    { success: false, message: "فرمت انتخابی پشتیبانی نمی‌شود" },
                    { status: 422 }
                );
            }

            if (poster.size > 5 * 1024 * 1024) {
                return NextResponse.json(
                    { success: false, message: "حجم پوستر بیشتر از حد مجاز است" },
                    { status: 422 }
                );
            }

            if (item.poster) {
                const oldPosterPath = path.join(process.cwd(), "public", item.poster);
                await fs.unlink(oldPosterPath).catch(() => { });
            }

            const extname = path.extname(poster.name);
            const filename = `poster_${uuidv4()}${extname}`;
            const uploadDir = path.join(process.cwd(), "public", "uploads", "poster");

            await fs.mkdir(uploadDir, { recursive: true });

            const fullPatch = path.join(uploadDir, filename);
            await fs.writeFile(fullPatch, Buffer.from(await poster.arrayBuffer()));

            updated.poster = `/uploads/poster/${filename}`;
        };

        if (updated.title) {
            try {
                await updatedReelsShcema.validate({ title: updated.title });
            } catch {
                return NextResponse.json(
                    { success: false, message: "اطلاعات وارد شده معتبر نیست" },
                    { status: 400 }
                );
            }
        };

        const updateReels = await Reels.findByIdAndUpdate(
            id,
            { $set: updated },
            { new: true }
        ).lean();

        return NextResponse.json(
            {
                success: true,
                message: "ریلز با موفقیت ویرایش شد",
                data: updateReels,
            },
            { status: 200 }
        );
    } catch (err: any) {
        console.log("Error Update Reels =>", err);
        return NextResponse.json(
            { success: false, message: "خطا در ویرایش ریلز" },
            { status: 500 }
        );
    }
};

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
        await ConnectedDB();

        const user = await authenticate(req);
        if (!user || !["admin", "author"].includes(user.role)) {
            return NextResponse.json({
                success: false,
                message: "نقش شما معتبر نیست"
            }, { status: 401 })
        };

        const { id } = await params;

        if (!isObjectId(id)) {
            return NextResponse.json({
                succcess: false,
                message: "برای ویرایش از id استفاده کنید"
            }, { status: 400 })
        };

        const item = await Reels.findById(id);
        if (!item) {
            return NextResponse.json({
                success: false,
                message: "ریلز یافت نشد"
            }, { status: 404 })
        };

        if (user.role !== "admin" && item.user.toString() !== user._id.toString()) {
            return NextResponse.json(
                { success: false, message: "شما فقط می‌توانید ریلزهای خودتان را حذف کنید" },
                { status: 403 }
            );
        };

        if (item.reels) {
            const oldPath = path.join(process.cwd(), "public", item.reels);
            await fs.unlink(oldPath).catch(() => { });
        };

        if (item.poster) {
            const oldPath = path.join(process.cwd(), "public", item.poster);
            await fs.unlink(oldPath).catch(() => { });
        };

        await Reels.findByIdAndDelete(id);

        return NextResponse.json({
            success: true,
            message: "ریلز باموفقیت حذف شد"
        }, { status: 200 })
    } catch (err: any) {
        console.log("Error Delete Reel =>", err);
        return NextResponse.json({
            success: false,
            message: "خطا در حذف ریلز"
        }, { status: 500 })
    }
};