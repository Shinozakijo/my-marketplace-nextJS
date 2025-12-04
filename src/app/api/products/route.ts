import prisma from "@/../lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/../lib/auth";

export async function GET() {
    const products = await prisma.product.findMany({
        orderBy: { id: 'asc' }
    });
    return new Response(JSON.stringify(products), {
        headers: { 'Content-Type': 'application/json' },
    })
}

export async function POST(req: Request) {
    try {
        const session = await getServerSession(authOptions);
        if (!session) {
            return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401 });
        }
        const body = await req.json();
        const { title, description, price } = body;
        if (!title || price == null){
            return new Response(JSON.stringify({ error: 'Title and Price are required' }), { status: 400 });
        }
        const product = await prisma.product.create({
            data: {
                title,
                description,
                price: Number(price),
            }
        });
        return new Response(JSON.stringify(product), { status: 201, headers: { 'Content-Type': 'application/json' } });
    } catch (err) {
        console.error(err);
        return new Response(JSON.stringify({ error: 'Internal Server Error'}), { status: 500 }); 
    }
}