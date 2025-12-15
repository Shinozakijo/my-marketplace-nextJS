import './globals.css';
import Link from 'next/link';
import QueryProvider from './providers/QueryProvider';

export const metadata = {
  title: 'My Marketplace',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="th">
      <body className="bg-gray-50 text-gray-900 min-h-screen">
        <header className="container mx-auto px-4 py-4">
          <div className="container mx-auto px-4 py-4 flex justify-between items-center">
            <Link href="/" className='text-xl font-semibold'>My Marketplace</Link>
            <nav className='space-x-4 text-sm'>
              <Link href="/products" className="text-gray-600 hover:text-gray-900">Products</Link>
              <Link href="/about" className="text-gray-600 hover:text-gray-900">About Us</Link>
              <Link href="/auth/login" className="text-gray-600 hover:text-gray-900">Log in</Link>
            </nav>
          </div>
        </header>
        <QueryProvider>
          <main className="container mx-auto px-4 py-8">
            {children}
          </main>
        </QueryProvider>
        <footer className="border-t mt-16">
          <div className="container mx-auto px-4 py-6 text-sm text-gray-500">
            © {new Date().getFullYear()} My Marketplace
          </div>
        </footer>
      </body>
    </html>
  );
}
