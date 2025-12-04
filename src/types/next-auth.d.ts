import "next-auth";
import "next-auth/jwt";

declare module "next-auth" {
  interface User {
    // include role from your Prisma schema
    role?: string | null;
  }

  interface Session {
    user: {
      name?: string | null;
      email?: string | null;
      role?: string | null;
    };
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    role?: string | null;
  }
}
