import { PrismaAdapter } from '@next-auth/prisma-adapter';
import CredentialsProvider from 'next-auth/providers/credentials';
import { NextAuthOptions, Session, User } from 'next-auth';
import type { AdapterUser } from 'next-auth/adapters';
import prisma from './prisma';
import bcrypt from 'bcryptjs';
import { JWT } from 'next-auth/jwt';

export const authOptions: NextAuthOptions = {
    adapter: PrismaAdapter(prisma),
    session: { strategy: 'jwt' },
    providers: [
        CredentialsProvider({
            id: 'credentials',
            name: 'credentials',
            credentials: {
                email: { label: 'Email', type: 'text' },
                password: { label: 'Password', type: 'password' },
            },
            async authorize(credentials) {
                if(!credentials) return null;
                const user = await prisma.user.findUnique({ where: { email: credentials.email } });
                if (!user || !user.password) return null;
                const vaild = await bcrypt.compare(credentials.password, user.password);
                if (!vaild) return null;
                return { id: String(user.id), email: user.email, name: user.name ?? undefined, role: user.role };
            },
        }),  
    ],
    callbacks: {
        async jwt({ token, user }: { token: JWT; user?: User | AdapterUser | null }) {
            if (user?.role) {
                token.role = user.role as string;
            }
            return token;
        },
        async session({ session, token }: { session: Session; token: JWT }) {
            session.user = {
                ...session.user,
                role: token.role ?? null,
            };
            return session;
        },
    },
    secret: process.env.NEXTAUTH_SECRET,
}
