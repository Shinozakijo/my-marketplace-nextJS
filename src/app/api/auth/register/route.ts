import prisma  from "@/../lib/prisma";
import bcrypt  from "bcryptjs";

export async function POST(request: Request) {
    try {
        const { email, password, name } = await request.json();
        if (!email || !password) {
            return new Response(JSON.stringify({ message: "Email and password are required" }), { status: 400 });
        }
        const existingUser = await prisma.user.findUnique({ where: { email } });
        if (existingUser) {
            return new Response(JSON.stringify({ message: "User already exists" }), { status: 400 });
        }
        const hashed = await bcrypt.hash(password, 10);
        const user = await prisma.user.create({ data: { email, name, password: hashed } });
        return new Response(JSON.stringify({ message: "User created", userId: user.id }), { status: 201 });
    } catch (err) {
        console.error(err);
        return new Response(JSON.stringify({ message: "Internal Server Error" }), { status: 500 });
    }
}