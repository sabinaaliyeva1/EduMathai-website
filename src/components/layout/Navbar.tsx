'use client';
import Link from 'next/link';
import { useState } from 'react';

export default function Navbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(false); // В будущем заменим на AuthStore

  return (
    <nav className="flex items-center justify-between px-6 py-4 bg-white border-b border-slate-100 sticky top-0 z-50">
      <Link href="/" className="text-2xl font-bold text-primary flex items-center gap-2">
        <span className="text-3xl">🧮</span>
        <span>MathKids</span>
      </Link>
      
      <div className="hidden md:flex items-center gap-8 text-slate-600 font-medium">
        <Link href="/topics" className="hover:text-primary transition-colors">Темы</Link>
        <Link href="/premium" className="hover:text-primary transition-colors text-amber-500">Premium</Link>
      </div>

      <div className="flex items-center gap-4">
        {isLoggedIn ? (
          <Link href="/dashboard" className="px-5 py-2 rounded-full bg-primary text-white hover:bg-primary-hover transition-all">
            Мой кабинет
          </Link>
        ) : (
          <>
            <Link href="/login" className="text-slate-600 hover:text-primary">Вход</Link>
            <Link href="/register" className="px-5 py-2 rounded-full bg-primary text-white hover:bg-primary-hover transition-all shadow-lg shadow-indigo-100">
              Начать бесплатно
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}
