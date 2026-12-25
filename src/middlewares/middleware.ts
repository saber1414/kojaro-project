import { NextRequest, NextResponse } from "next/server";
import { jwtVerify } from "jose";

const JWT_SECRET = new TextEncoder().encode(process.env.JWT_SECRET!);

const PROTECTED_ROUTES: Record<string, string[]> = {
    "/adminPanel": ["admin"],
    "/userPanel": ["user", "admin", "author"],
};

async function verifyTokenEdge(token: string) {
    try {
        const { payload } = await jwtVerify(token, JWT_SECRET);
        return payload as { id: string; role: string };
    } catch {
        return null;
    }
}

export async function middleware(req: NextRequest) {
    const { pathname } = req.nextUrl;

    const matchedRoute = Object.keys(PROTECTED_ROUTES).find((route) =>
        pathname.startsWith(route)
    );

    if (!matchedRoute) return NextResponse.next();

    const token = req.cookies.get("token")?.value;

    if (!token) {
        return NextResponse.rewrite(new URL("/not-found", req.url));
    }

    const payload = await verifyTokenEdge(token);
    if (!payload) {
        return NextResponse.rewrite(new URL("/not-found", req.url));
    }

    const allowedRoles = PROTECTED_ROUTES[matchedRoute];
    if (!allowedRoles.includes(payload.role)) {
        return NextResponse.rewrite(new URL("/not-found", req.url));
    }

    return NextResponse.next();
}

export const config = {
    matcher: ["/adminPanel/:path*", "/userPanel/:path*"],
};