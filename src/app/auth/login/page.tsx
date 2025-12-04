'use client'
import { useForm } from "react-hook-form"
import { signIn } from "next-auth/react"
import { useRouter } from "next/navigation";
import Link from "next/link";

type LoginForm = { email: string; password: string }

export default function LoginPage() {
    const router = useRouter()
    const { register, handleSubmit } = useForm<LoginForm>()

    async function onSubmit(data: LoginForm) {
        const res = await signIn('credentials', {
            redirect: false,
            email: data.email,
            password: data.password,
        })
        if (res && (res).error) {
            alert(`Login failed: ${res.error}`)
        } else {
            router.push('/')
        }
    }

    return (
        <section>
            <h1 className="text-2xl font-bold mb-4">Login</h1>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 max-w-md">
                <div>
                    <label className="block text-sm font-medium">Email</label>
                    <input {...register("email")} className="mt-1 w-full border rounded px-2 py-1" />
                </div>
                <div>
                    <label className="block text-sm font-medium">Password</label>
                    <input type="password" {...register("password")} className="mt-1 w-full border rounded px-2 py-1" />
                </div>
                <div>
                    <button className="px-4 py-2 bg-indigo-600 text-white rounded mr-2">Login</button>
                    <Link href="/auth/register" className="inline-block px-4 py-2 bg-indigo-600 text-white rounded">Register</Link>
                </div>
            </form>
        </section>
    )
}