import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import ConnectedDB from "@/lib/db";
import { User } from "@/models/Index";

const handler = NextAuth({
    providers: [
        GoogleProvider({
            clientId: process.env.GOOGLE_CLIENT_ID!,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
        }),
    ],
    session: { strategy: "jwt" },
    callbacks: {
        async signIn({ user, account, profile }) {
            try {
                await ConnectedDB();

                if (account?.provider === "google" && user.email) {
                    const existingUser = await User.findOne({ email: user.email });

                    if (!existingUser) {
                        await User.create({
                            fullname: profile?.name || "کاربر گوگل",
                            username:
                                user.email.split("@")[0] +
                                "_" +
                                Math.random().toString(36).slice(2, 6),
                            email: user.email,
                            image: profile?.image || null,
                            role: "user",
                            isVerified: true,
                            provider: "google",
                            hasPassword: false,
                        });
                    }
                }
                return true;
            } catch (err) {
                console.error("Google signIn error:", err);
                return false;
            }
        },
        async jwt({ token, user }) {
            if (token.email) {
                await ConnectedDB();
                const dbUser = await User.findOne({ email: token.email }).select(
                    "_id role username fullname image"
                );
                if (dbUser) {
                    token.id = dbUser._id.toString();
                    token.role = dbUser.role;
                    token.username = dbUser.username;
                    token.fullname = dbUser.fullname;
                    token.picture = dbUser.image;
                }
            }
            return token;
        },
        async session({ session, token }) {
            if (session.user) {
                session.user.id = token.id as string;
                (session.user as any).role = token.role as string;
                (session.user as any).username = token.username as string;
                (session.user as any).fullname = token.fullname as string;
            }
            return session;
        },
    },
    pages: {
        signIn: "/signIn",
        error: "/signIn",
    },
    secret: process.env.NEXTAUTH_SECRET,
});

export { handler as GET, handler as POST };