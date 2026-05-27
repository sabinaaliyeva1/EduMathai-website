import Link from 'next/link';

export default function Home() {
  return (
    <div className="flex flex-col items-center">
      {/* Hero Section */}
      <section className="w-full max-w-6xl px-6 pt-16 pb-24 flex flex-col md:flex-row items-center gap-12">
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 leading-tight mb-6">
            Математика станет <span className="text-primary">любимым</span> предметом!
          </h1>
          <p className="text-lg text-slate-600 mb-8 max-w-lg">
            Генерируй умные задания по школьной программе, решай тесты и получай награды. 
            Персональный AI-помощник поможет подтянуть слабые темы.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <Link href="/register" className="px-8 py-4 bg-primary text-white rounded-2xl text-lg font-bold hover:scale-105 transition-transform shadow-xl shadow-indigo-200">
              Попробовать бесплатно
            </Link>
            <Link href="/topics" className="px-8 py-4 bg-white text-slate-700 border-2 border-slate-100 rounded-2xl text-lg font-bold hover:bg-slate-50 transition-colors">
              Смотреть темы
            </Link>
          </div>
        </div>
        
        <div className="flex-1 relative">
          <div className="w-full aspect-square bg-indigo-50 rounded-[3rem] rotate-3 absolute inset-0 -z-10"></div>
          <div className="w-full aspect-square bg-white rounded-[3rem] shadow-2xl flex items-center justify-center p-8 border border-indigo-50">
             {/* Здесь будет иллюстрация или анимированный элемент */}
             <div className="text-[120px]">🚀</div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="w-full bg-white py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-16 text-slate-900">Как это работает?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              { title: "Загрузка", desc: "Учитель или родитель загружает учебник в PDF", icon: "📚", color: "bg-blue-50" },
              { title: "Анализ", desc: "AI разбивает книгу на темы и создает сотни задач", icon: "🧠", color: "bg-purple-50" },
              { title: "Практика", desc: "Ребенок решает тесты и видит свой прогресс", icon: "🏆", color: "bg-amber-50" },
            ].map((step, i) => (
              <div key={i} className="flex flex-col items-center text-center p-8 rounded-3xl border border-slate-50 hover:shadow-lg transition-shadow">
                <div className={`w-20 h-20 ${step.color} rounded-2xl flex items-center justify-center text-4xl mb-6`}>
                  {step.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                <p className="text-slate-500">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
