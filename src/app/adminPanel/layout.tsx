import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import ConnectedDB from "@/lib/db";
import UserModel from "@/models/User";
import { verifyToken } from "@/utils/auth";

export default async function AdminLayout({
    children,
}: { children: React.ReactNode }) {
    await ConnectedDB();

    const token = (await cookies()).get("token")?.value;
    if (!token) notFound();

    const payload = verifyToken(token);
    if (!payload?.id) notFound();

    const user = await UserModel.findById(payload.id).select("role").lean();
    if (!user || user.role !== "admin") notFound();

    return <>{children}</>;
};