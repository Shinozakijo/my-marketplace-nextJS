import prisma from "@/../lib/prisma";

type Props = { params: { id: string } }

export default async function ProductDetailPage({ params }: Props) {
    const { id } = await params;
    const product = await prisma.product.findUnique({ where: { id: Number(id) } });

    if (!product) {
        return (
            <section>
                <h1 className="text-2xl font-bold mb-2">Product not found</h1>
            </section>
        )
    }
    return (
        <section>
            <h1 className="text-2xl font-bold mb-4">{product.title}</h1>
            <p className="mb-4">สร้างเมื่อ: {new Date(product.createdAt).toLocaleString()}</p>
            <div className="bg-white p-4 rounded shadow">
                <p className="mb-2">ราคา: ฿{product.price}</p>
                <p className="text-gray-700 mb-4">{product.description ?? 'รายละเอียดสินค้า — ยังไม่มีข้อมูล'}</p>
            </div>
        </section>
    )
}