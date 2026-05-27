'use client';
import Link from 'next/link';

export default function RegisterPage() {
  return (
    <div className="min-h-[calc(100vh-80px)] flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-md bg-white rounded-[2.5rem] shadow-xl p-10 border border-slate-50">
        <h1 className="text-3xl font-bold text-slate-900 mb-2 text-center">Привет! ✨</h1>
        <p className="text-slate-500 text-center mb-8">Создай аккаунт, чтобы сохранять свои успехи.</p>
        <form className="space-y-5">
          <input type="text" className="w-full px-5 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-primary outline-none transition-all" placeholder="Имя" />
          <input type="email" className="w-full px-5 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-primary outline-none transition-all" placeholder="Email" />
          <input type="password" className="w-full px-5 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-primary outline-none transition-all" placeholder="Пароль" />
          <button className="w-full py-4 bg-primary text-white rounded-2xl font-bold text-lg hover:bg-primary-hover shadow-lg shadow-indigo-100 transition-all mt-4">Зарегистрироваться</button>
        </form>
        <p className="text-center mt-8 text-slate-500">Уже есть аккаунт? <Link href="/login" className="text-primary font-bold hover:underline">Войти</Link></p>
      </div>
    </div>
  );
}
