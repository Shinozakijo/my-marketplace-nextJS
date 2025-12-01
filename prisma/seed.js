import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
    await prisma.product.createMany({
        data: [
            { title: 'Product A', description: 'สินค้า A', price: 199 },
            { title: 'Product B', description: 'สินค้า B', price: 499 },
            { title: 'Product C', description: 'สินค้า C', price: 999 },
        ],
    });

    console.log('Seeding completed.');
}

main().catch((e) => {
    console.error(e);
    process.exit(1);
}).finally(async () => {
    await prisma.$disconnect();
});