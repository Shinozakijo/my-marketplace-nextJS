import prisma from "@/../lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/../lib/auth";

export async function GET(req: Request, { params }: { params: { id: string } }) {
    const { id } = await params;
    const product = await prisma.product.findUnique({ where: { id: Number(id) } });
    if (!product) {
        return new Response(JSON.stringify({ error: 'Product not found' }), { status: 404 });
    }
    return new Response(JSON.stringify(product), {
        headers: { 'Content-Type': 'application/json' },
    });
}

export async function PATCH(req: Request, { params }: { params: { id: string } }) {
    try {
        const session = await getServerSession(authOptions);
        if (!session) {
            return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401 });
        }
        const { id } = await params;
        const body = await req.json();
        const product = await prisma.product.update({
            where: { id: Number(id) },
            data: {
                title: body.title,
                description: body.description,
                price: body.price != null ? Number(body.price) : undefined,
            },
        })
        return new Response(JSON.stringify(product), {
            headers: { 'Content-Type': 'application/json' },
        });
    } catch (err) {
        console.error(err);
        return new Response(JSON.stringify({ error: 'Internal Server Error' }), { status: 500 });
    }
}

export async function DELETE(req: Request, { params }: { params: { id: string } }) {
    try {
        const session = await getServerSession(authOptions)
        if (!session) return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401 })

        const { id } = await params;
        await prisma.product.delete({ where: { id: Number(id) } });
        return new Response(null, { status: 204 });
    } catch (err) {
        console.error(err);
        return new Response(JSON.stringify({ error: 'Internal Server Error' }), { status: 500 });
    }
}