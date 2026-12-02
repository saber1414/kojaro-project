import ConnectedDB from "./db";
import { Banner } from "@/models/Index";

export const getInitialBanners = async () => {
    try {
        await ConnectedDB();

        const banners = await Banner.find({ isActive: true })
            .select("_id title slug link image")
            .sort({ order: 1, createdAt: -1 })
            .lean();

        return JSON.parse(JSON.stringify(banners))

    } catch (err: any) {
        console.error("getInitialBanners error:", err);
        return [];
    }
};