export default function PremiumPage() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-16 text-center">
      <h1 className="text-4xl md:text-5xl font-black mb-4">Выбери свою <span className="text-primary">суперсилу</span>! ⚡</h1>
      <p className="text-slate-500 text-lg mb-12">Учись быстрее и эффективнее с AI-рекомендациями.</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        {/* Free Plan */}
        <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm text-left">
          <h3 className="text-2xl font-bold mb-2">Бесплатно</h3>
          <div className="text-4xl font-black mb-6">0 ₽ <span className="text-lg text-slate-400 font-normal">/ мес</span></div>
          <ul className="space-y-4 mb-10 text-slate-600">
            <li>✅ 3 теста в день</li>
            <li>✅ Базовые темы</li>
            <li>✅ Результаты в конце</li>
            <li className="opacity-50 text-sm italic">❌ AI рекомендации</li>
            <li className="opacity-50 text-sm italic">❌ История всех тестов</li>
          </ul>
          <button className="w-full py-4 rounded-2xl font-bold border-2 border-slate-100 hover:bg-slate-50 transition-colors">Текущий план</button>
        </div>

        {/* Paid Plan */}
        <div className="bg-indigo-600 p-10 rounded-[3rem] text-white text-left shadow-2xl shadow-indigo-200 relative overflow-hidden">
          <div className="absolute top-6 right-6 bg-secondary text-white text-xs font-black px-3 py-1 rounded-full uppercase">Популярно</div>
          <h3 className="text-2xl font-bold mb-2">Премиум (Pro)</h3>
          <div className="text-4xl font-black mb-6">490 ₽ <span className="text-lg opacity-70 font-normal">/ мес</span></div>
          <ul className="space-y-4 mb-10 opacity-90">
            <li>✅ Неограниченно тестов</li>
            <li>✅ AI-анализ слабых мест</li>
            <li>✅ Доступ ко всем темам</li>
            <li>✅ Персональные подборки</li>
            <li>✅ Без рекламы</li>
          </ul>
          <button className="w-full py-4 bg-white text-primary rounded-2xl font-bold text-lg hover:scale-105 transition-transform shadow-xl">Стать Pro 🚀</button>
        </div>
      </div>
    </div>
  );
}
