import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import { Analytics } from "@vercel/analytics/next";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "PixelProof | AI Ad Generator",
  description: "Turn customer reviews into high-converting ad creatives in seconds.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-gray-50 min-h-screen flex flex-col`}>
        
        {/* --- GLOBAL NAVIGATION BAR --- */}
        <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16">
              
              {/* Logo */}
              <div className="flex items-center">
                <Link href="/" className="text-2xl font-bold text-indigo-600 tracking-tight hover:opacity-80 transition-opacity">
                  PixelProof
                </Link>
              </div>

              {/* Navigation Links */}
              <div className="flex items-center space-x-2">
                <Link 
                  href="/" 
                  className="text-gray-600 hover:text-indigo-600 hover:bg-indigo-50 px-4 py-2 rounded-lg text-sm font-medium transition-all"
                >
                  Generator
                </Link>
                <Link 
                  href="/history" 
                  className="text-gray-600 hover:text-indigo-600 hover:bg-indigo-50 px-4 py-2 rounded-lg text-sm font-medium transition-all"
                >
                  History
                </Link>
              </div>

            </div>
          </div>
        </nav>

        {/* --- MAIN PAGE CONTENT --- */}
        <main className="flex-grow p-4 sm:p-8">
          {children}
        </main>

        {/* --- FOOTER --- */}
        <footer className="bg-white border-t border-gray-200 py-6 mt-auto">
          <div className="max-w-5xl mx-auto px-4 text-center text-sm text-gray-500">
            © {new Date().getFullYear()} PixelProof. Built with Next.js, Groq, and Supabase.
          </div>
        </footer>

        <Analytics />
      </body>
    </html>
  );
}