import Link from 'next/link';
import prisma from '@/../lib/prisma';
import { getServerSession } from "next-auth";
import { authOptions } from "@/../lib/auth";

interface ProductPreview {
  id: number;
  title: string;
  price: number;
}

export default async function ProductsPage() {
    const session = await getServerSession(authOptions);
    console.log(session);
    const products = await prisma.product.findMany({
        orderBy: { createdAt: 'asc' }
    });

    return(
        <section>
            <h1 className="text-2xl font-bold mb-4">Products</h1>
            <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-3'>
                {products.map((p: ProductPreview) => (
                    <article key={p.id} className="p-6 bg-white rounded shadow">
                        <h2 className="font-semibold text-lg">{p.title}</h2>
                        <p className="text-sm text-gray-600 mb-3">{p.price}</p>
                        <Link href={`/products/${p.id}`} className="text-blue-600 hover:underline">View Details</Link>
                    </article>
                ))}
            </div>
        </section>
    )
}