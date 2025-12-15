import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import NewProductForm from '../app/components/NewProductForm';
import { describe, vi, it, afterEach } from 'vitest';

describe('NewProductForm', () => {
    afterEach(() => {
        vi.resetAllMocks();
    })

    it('renders and submits form', async () => {
        vi.stubGlobal('fetch', vi.fn(() =>
            Promise.resolve({ ok: true, json: () => Promise.resolve({ id: 1}) } as Response)
        ))
        
        render(<NewProductForm />);

        const title = screen.getByLabelText(/Title/i);
        const price = screen.getByLabelText(/Price/i);
        const submit = screen.getByRole('button', { name: /Add Product/i });

        fireEvent.change(title, { target: { value: 'X' } });
        fireEvent.change(price, { target: { value: '10' } });
        fireEvent.click(submit);

        await waitFor(() => {
            expect(window.location.href).toContain('/products');
        });
    });
});