'use client';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';

const schema = z.object({
    title: z.string().min(1, 'Title is required'),
    price: z.number().min(0, 'Price must be at least 0'),
    description: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

export default function NewProductForm() {
    const [ loading, setLoading ] = useState(false);
    const { register, handleSubmit, formState: { errors }, reset } = useForm<FormData>({
        resolver: zodResolver(schema),
        defaultValues: { title: '', price: 0, description: '' },
    })
    const qc = useQueryClient();
    const mutation = useMutation({
        mutationFn: async (data: FormData) => {
            const res = await fetch('/api/products', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
            });
            if (!res.ok) {
                const err = await res.json().catch(() => ({ error: 'Unknown' }))
                throw new Error(err?.error || 'Create failed')
            }
            return res.json();
        },
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ['products'] })
            reset();
        },
    })

    async function onSubmit(data: FormData) {
        setLoading(true);
        try {
            await mutation.mutateAsync(data);
            window.location.href = '/products';
        } catch (err) {
            alert((err as Error).message);
        } finally {
            setLoading(false);
        }
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)} className='space-y-4 max-w-md'>
            <div>
                <label className='block text-sm font-medium'>Title</label>
                <input {...register('title')} className="mt-1 w-full border rounded px-2 py-1" />
                {errors.title && <p className="text-sm text-red-600">{String(errors.title.message)}</p>}
            </div>

            <div>
                <label className="block text-sm font-medium">Description</label>
                <textarea {...register('description')} className="mt-1 w-full border rounded px-2 py-1" />
            </div>

            <div>
                <label className="block text-sm font-medium">Price (THB)</label>
                <input type="number" {...register('price', { valueAsNumber: true })} className="mt-1 w-full border rounded px-2 py-1" />
                {errors.price && <p className="text-sm text-red-600">{String(errors.price.message)}</p>}
            </div>

            <div>
                <button type="submit" disabled={loading || mutation.isPending} className="px-4 py-2 bg-indigo-600 text-white rounded">
                    {loading || mutation.isPending ? 'กำลังบันทึก...' : 'สร้างสินค้า'}
                </button>
            </div>
        </form>
    )
}