import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { PrismaAdapter } from "@next-auth/prisma-adapter";
import { PrismaClient } from "@generated/prisma";
import { compare } from "bcryptjs";

const prisma = new PrismaClient();

const handler = NextAuth({
    adapter: PrismaAdapter(prisma),
    providers: [
        CredentialsProvider({
            name: "Credentials",
            credentials: {
                email: { label: "Email", type: "email" },
                password: { label: "Password", type: "password" },
            },
            async authorize(credentials) {
                if (!credentials?.email || !credentials?.password) return null;
                const user = await prisma.user.findUnique({ where: { email: credentials.email } });
                if (!user || !user.password) return null;
                const isValid = await compare(credentials.password, user.password);
                if (!isValid) return null;
                return user;
            },
        }),
        // Add GoogleProvider here if needed
    ],
    session: { strategy: "jwt" },
    secret: process.env.NEXTAUTH_SECRET,
    pages: {
        signIn: "/login",
    },
    callbacks: {
        async session({ session, token, user }) {
            if (token?.sub) session.userId = token.sub;
            return session;
        },
        async jwt({ token, user }) {
            if (user) token.sub = user.id;
            return token;
        },
    },
});

export { handler as GET, handler as POST };