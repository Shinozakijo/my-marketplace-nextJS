import Link from 'next/link';
import { getServerSession } from "next-auth";
import { authOptions } from "@/../lib/auth";

export default async function Home() {
  const session = await getServerSession(authOptions);
  const isAdmin = session?.user?.role === 'ADMIN';
  return (
    <section>
      <h1 className="text-3xl font-bold mb-4">Welcome to My Marketplace</h1>
      <p className="text-lg text-gray-700">
        Discover a variety of products and enjoy seamless shopping experience.
      </p>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="p-6 bg-white mt-4 rounded shadow">
          <h2 className="font-semibold">Products</h2>
          <Link href="/products" className="text-gray-600 hover:text-gray-900">Product Link</Link>
        </div>
        {isAdmin ? 
          <div className="p-6 bg-white mt-4 rounded shadow">
            <h2 className="font-semibold">New Product</h2>
            <Link href="/products/new" className="text-gray-600 hover:text-gray-900">New Product</Link>
          </div>
          : null}
      </div>
    </section>
  );
}
