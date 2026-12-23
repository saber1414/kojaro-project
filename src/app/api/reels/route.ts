import ConnectedDB from "@/lib/db";
import { authenticate } from "@/middlewares/auth";
import { Reels } from "@/models/Index";
import { reelsShcema } from "@/validations/reelsSchema";
import { NextRequest, NextResponse } from "next/server";
import path from "path";
import fs from "fs/promises";
import { v4 as uuidv4 } from "uuid";
import { Types } from "mongoose";

export async function GET() {
    try {
        await ConnectedDB();

        const reels = await Reels.find({})
            .populate("user", "fullname username image")
            .sort({ createdAt: -1 })
            .select("-__v")
            .lean();

        return NextResponse.json({
            success: true,
            data: reels
        }, { status: 200 })
    } catch (err: any) {
        return NextResponse.json({
            success: false,
            message: "خطا در دریافت ریلزها"
        }, { status: 500 })
    }
};

export async function POST(req: NextRequest) {
    try {
        await ConnectedDB();

        const user = await authenticate(req);
        if (!user || !["admin", "author"].includes(user.role)) {
            return NextResponse.json({
                success: false,
                message: "نقش شما معتبر نیست"
            }, { status: 401 })
        };

        const formData = await req.formData();

        const title = formData.get("title") as string | null;
        const reels = formData.get("reels") as File | null;
        const poster = formData.get("poster") as File | null;

        let reelsPath: string | null = null;

        try {
            await reelsShcema.validate(
                { title, reels, poster },
                { abortEarly: false }
            );
        } catch (err: any) {
            return NextResponse.json({
                success: false,
                message: err.errors?.[0] || "اطلاعات وارد شده معتبر نیست",
            }, { status: 400 });
        }

        if (reels && reels.size > 0) {
            const allowedTypes = [
                "video/mp4",
                "video/webm",
                "video/ogg",
                "video/quicktime",
                "video/x-matroska"
            ];

            if (!allowedTypes.includes(reels.type)) {
                return NextResponse.json({
                    success: false,
                    message: "فرمت انتخابی پشتیبانی نمی شود"
                }, { status: 422 })
            };

            if (reels.size > 100 * 1024 * 1024) {
                return NextResponse.json({
                    success: false,
                    message: "حجم ریلز نباید بیشتر از 100 مگابایت باشد"
                }, { status: 422 })
            };

            const ext = path.extname(reels.name);
            const filename = `reel_${uuidv4()}${ext}`;
            const uploadDir = path.join(process.cwd(), "public", "uploads", "reels");

            await fs.mkdir(uploadDir, { recursive: true });

            const fullPatch = path.join(uploadDir, filename);

            await fs.writeFile(fullPatch, Buffer.from(await reels.arrayBuffer()));

            reelsPath = `/uploads/reels/${filename}`
        };

        let posterPath: string | null = null;

        if (poster && poster.size > 0) {
            const allowedTypes = [
                "image/png",
                "image/webp",
                "image/jpeg",
                "image/svg+xml",
                "image/gif",
            ];
            if (!allowedTypes.includes(poster.type)) {
                return NextResponse.json({
                    success: false,
                    message: "فرمت انتخابی پشتیبانی نمی شود"
                }, { status: 422 })
            };

            if (poster.size > 5 * 1024 * 1024) {
                return NextResponse.json({
                    success: false,
                    message: "حجم پوستر بیشت از حدمجاز می باشد"
                }, { status: 422 })
            };

            const extname = path.extname(poster.name);
            const filename = `poster_${uuidv4()}${extname}`;
            const uploadDir = path.join(process.cwd(), "public", "uploads", "poster");

            await fs.mkdir(uploadDir, { recursive: true });

            const fullPatch = path.join(uploadDir, filename);

            await fs.writeFile(fullPatch, Buffer.from(await poster.arrayBuffer()));

            posterPath = `/uploads/poster/${filename}`
        };

        const newReel = await Reels.create({
            title: title?.trim(),
            reels: reelsPath,
            poster: posterPath,
            user: user._id
        });

        const populated = await Reels.findById(newReel._id)
            .populate("user", "fullname username image")
            .select("-__v")
            .lean();

        return NextResponse.json({
            success: true,
            data: populated,
            message: "ریلز باموفقیت آپلود شد"
        }, { status: 201 })

    } catch (err: any) {
        console.log('Error =>', err);
        return NextResponse.json({
            success: false,
            message: "خطا در آپلود فایل"
        }, { status: 500 })
    }
};

export async function DELETE(req: NextRequest) {
    try {
        await ConnectedDB();

        const user = await authenticate(req);
        if (!user || !["admin", "author"].includes(user.role)) {
            return NextResponse.json(
                { success: false, message: "نقش شما معتبر نیست" },
                { status: 401 }
            );
        };

        const body = await req.json();
        const { ids } = body;

        if (!Array.isArray(ids) || ids.length === 0) {
            return NextResponse.json(
                { success: false, message: "حداقل یک شناسه انتخاب کنید" },
                { status: 400 }
            );
        };

        const validIds = ids.filter((id) => Types.ObjectId.isValid(id));
        if (validIds.length === 0) {
            return NextResponse.json(
                { success: false, message: "شناسه‌های ارسال‌شده معتبر نیستند" },
                { status: 400 }
            );
        };

        const reels = await Reels.find({
            _id: { $in: validIds },
        }).select("_id user reels poster").lean();

        if (reels.length === 0) {
            return NextResponse.json(
                { success: false, message: "هیچ ریلزی یافت نشد" },
                { status: 404 }
            );
        };

        let reelsToDelete = reels;

        if (user.role === "author") {
            reelsToDelete = reelsToDelete.filter(
                (reel) => reel.user.toString() === user._id.toString()
            );

            if (reelsToDelete.length === 0) {
                return NextResponse.json(
                    { success: false, message: "شما فقط می‌توانید ریلزهای خودتان را حذف کنید" },
                    { status: 403 }
                );
            }
        };

        const idsToDelete = reelsToDelete.map((reel) => reel._id);

        for (const item of reelsToDelete) {
            if (item.reels) {
                const oldPath = path.join(process.cwd(), "public", item.reels);
                await fs.unlink(oldPath).catch(() => { });
            }

            if (item.poster) {
                const oldPosterPath = path.join(process.cwd(), "public", item.poster);
                await fs.unlink(oldPosterPath).catch(() => { });
            }
        };

        const result = await Reels.deleteMany({
            _id: { $in: idsToDelete },
        });

        return NextResponse.json(
            {
                success: true,
                message: `${result.deletedCount} ریلز با موفقیت حذف شد`,
                data: {
                    deletedCount: result.deletedCount,
                    deletedIds: idsToDelete,
                },
            },
            { status: 200 }
        );
    } catch (err: any) {
        console.log("Error Delete Reels =>", err);
        return NextResponse.json(
            { success: false, message: "خطا در حذف ریلزها" },
            { status: 500 }
        );
    }
};