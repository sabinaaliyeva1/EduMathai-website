import Link from 'next/link';

export default function TopicsPage() {
  const topics = [
    { id: 1, title: "Натуральные числа", icon: "🔢", count: 8, color: "bg-blue-50 text-blue-600" },
    { id: 2, title: "Дроби и проценты", icon: "🍰", count: 12, color: "bg-emerald-50 text-emerald-600" },
    { id: 3, title: "Уравнения", icon: "⚖️", count: 6, color: "bg-purple-50 text-purple-600" },
    { id: 4, title: "Геометрия", icon: "📐", count: 10, color: "bg-amber-50 text-amber-600" },
  ];

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <h1 className="text-4xl font-bold text-slate-900 mb-2">Выбери тему 📖</h1>
      <p className="text-slate-500 text-lg mb-10">Все темы соответствуют школьной программе.</p>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {topics.map((topic) => (
          <Link key={topic.id} href={`/topics/${topic.id}`} className="group">
            <div className="bg-white p-8 rounded-[2.5rem] border border-slate-50 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all text-center h-full">
              <div className={`w-20 h-20 ${topic.color} rounded-3xl flex items-center justify-center text-4xl mx-auto mb-6 group-hover:scale-110 transition-transform`}>
                {topic.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">{topic.title}</h3>
              <p className="text-slate-400 font-medium">{topic.count} подтем</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
