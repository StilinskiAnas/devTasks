import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { prisma } from "./prisma";
import bcrypt from "bcryptjs";
import { z } from "zod";


const schema = z.object({
    email: z.string().email(),
    password: z.string().min(6)
});

export const authOptions: NextAuthOptions = {
    session: { strategy: "jwt" },
    pages: { signIn: "/login" },
    providers: [
        CredentialsProvider({
            name: "Credentials",
            credentials: {
                email: { label: "Email", type: "email" },
                password: { label: "Password", type: "password" }
            },
            async authorize(credentials) {

                const parsed = schema.safeParse(credentials);
                if (!parsed.success) return null;
                const user = await prisma.user.findUnique({ where: { email: parsed.data.email } });
                if (!user) return null;
                
                const isPasswordValid = await bcrypt.compare(parsed.data.password, user.password);
                if (!isPasswordValid) return null;

                return {id: user.id, email: user.email, name: user.name};
            }
        })
    ],
    callbacks: {
        async jwt({ token, user }) {
            if (user) {
                token.id = user.id;
            }
            return token;
        },
        session({ session, token }) {
            if (session.user) {
                session.user.id = token.id;
            }
            return session;
    },
    },
};