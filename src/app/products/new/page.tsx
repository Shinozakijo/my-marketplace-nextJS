import { getServerSession } from "next-auth";
import { authOptions } from "@/../lib/auth";
import NewProductForm from "@/app/components/NewProductForm";
import Link from "next/link";

export default async function NewProductPage() {
    const session = await getServerSession(authOptions);

    if(!session) {
        return (
            <section>
                <h1 className="text-2xl font-bold mb-4">Unauthorized</h1>
                <p className="mt-4">Please log in to access this page.</p>
                <Link href="/auth/login" className="text-gray-600">Go to Login</Link>
            </section>
        )
    }

    return (
        <section>
            <h1 className="text-2xl font-bold mb-4">Create New Product</h1>
            <NewProductForm />
        </section>
    )
}