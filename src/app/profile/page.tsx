export default function ProfilePage() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold mb-8">Мой профиль 👤</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-1 bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-50 flex flex-col items-center">
          <div className="w-32 h-32 bg-indigo-100 rounded-full flex items-center justify-center text-5xl mb-4">👦</div>
          <h2 className="text-xl font-bold">Артем Иванов</h2>
          <p className="text-slate-500 mb-6 text-sm">Ученик 5 «Б» класса</p>
          <button className="w-full py-3 border-2 border-slate-100 rounded-xl font-bold hover:bg-slate-50 transition-colors">Изменить</button>
        </div>

        <div className="md:col-span-2 space-y-6">
          <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-50">
            <h3 className="text-lg font-bold mb-6">Мои достижения 🏆</h3>
            <div className="flex gap-4 flex-wrap">
              {['🔥 7 дней подряд', '⭐ 100 задач', '🎯 Снайпер', '🧠 Профи'].map((badge, i) => (
                <div key={i} className="px-4 py-2 bg-slate-50 rounded-full text-sm font-bold text-slate-600 border border-slate-100">
                  {badge}
                </div>
              ))}
            </div>
          </div>
          
          <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-50">
            <h3 className="text-lg font-bold mb-4">Статус подписки</h3>
            <div className="flex justify-between items-center">
              <div>
                <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-bold uppercase">Базовый план</span>
                <p className="mt-2 text-slate-500 text-sm">Осталось 3 бесплатных теста сегодня</p>
              </div>
              <button className="text-primary font-bold hover:underline">Улучшить до Pro</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
