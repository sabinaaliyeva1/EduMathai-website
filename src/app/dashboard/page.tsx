import Link from 'next/link';

export default function DashboardPage() {
  const stats = [
    { label: "Решено задач", value: "124", icon: "✅", color: "text-emerald-600" },
    { label: "Верных ответов", value: "88%", icon: "🎯", color: "text-indigo-600" },
    { label: "Твоё место", value: "12", icon: "🏆", color: "text-amber-600" },
  ];

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Привет, Артем! 👋</h1>
          <p className="text-slate-500 text-lg">Сегодня отличный день, чтобы решить пару задач.</p>
        </div>
        <Link href="/topics" className="px-6 py-3 bg-primary text-white rounded-2xl font-bold shadow-lg shadow-indigo-100 hover:scale-105 transition-transform">
          Начать учиться 🚀
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-[2rem] shadow-sm border border-slate-50">
            <div className="text-3xl mb-3">{stat.icon}</div>
            <div className={`text-3xl font-black ${stat.color}`}>{stat.value}</div>
            <div className="text-slate-500 font-medium">{stat.label}</div>
          </div>
        ))}
      </div>

      <h2 className="text-2xl font-bold mb-6">Продолжить изучение:</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
        <div className="bg-white p-8 rounded-[2rem] border-2 border-slate-50 hover:border-primary/20 transition-all cursor-pointer group">
          <div className="flex justify-between items-start mb-4 text-left">
            <div>
              <span className="px-3 py-1 bg-indigo-50 text-primary text-xs font-bold rounded-full">НАТУРАЛЬНЫЕ ЧИСЛА</span>
              <h3 className="text-xl font-bold mt-2">Деление с остатком</h3>
            </div>
            <span className="text-2xl group-hover:translate-x-1 transition-transform">➡️</span>
          </div>
          <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
            <div className="bg-primary h-full w-[65%] rounded-full"></div>
          </div>
          <p className="text-sm text-slate-400 mt-3 font-medium text-left">Пройдено 65% темы</p>
        </div>
        
        {/* Добавьте еще карточки при необходимости */}
      </div>
    </div>
  );
}
