'use client'
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";

const schema = z.object({ email: z.string().email(), password: z.string().min(6), name: z.string().optional() })
type FormData = z.infer<typeof schema>

export default function RegisterPage() {
    const router = useRouter();
    const { register, handleSubmit, formState: { errors } } = useForm<FormData>({ resolver: zodResolver(schema) });

    async function onSubmit(data: FormData) {
        const res = await fetch('/api/auth/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
        });
        if (res.ok) {
            alert('Registration successful! Please log in.');
            router.push('/auth/login')
        } else {
            const err = await res.json().catch(() => ({ error: 'Unknown error' }));
            alert(`Registration failed: ${err.error}`);
        }
    }

    return (
        <section>
            <h1 className="text-2xl font-bold mb-4">Register</h1>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 max-w-md">
                <div>
                    <label className="block text-sm font-medium">Name</label>
                    <input {...register("name")} className="mt-1 w-full border rounded px-2 py-1" />
                </div>
                <div>
                    <label className="block text-sm font-medium">Email</label>
                    <input {...register("email")} className="mt-1 w-full border rounded px-2 py-1" />
                    {errors.email && <p className="text-sm text-red-600">{errors.email.message}</p>}
                </div>
                <div>
                    <label className="block text-sm font-medium">Password</label>
                    <input {...register("password")} className="mt-1 w-full border rounded px-2 py-1" />
                    {errors.password && <p className="text-sm text-red-600">{errors.password.message}</p>}
                </div>
                <div>
                    <button className="px-4 py-2 bg-indigo-600 text-white rounded">Register</button>
                </div>
            </form>
        </section>
    )
}