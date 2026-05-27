import Link from 'next/link';

export default function SubtopicsPage({ params }: { params: { id: string } }) {
  const subtopics = [
    "Запись натуральных чисел",
    "Сложение и вычитание",
    "Признаки делимости",
    "Деление с остатком",
    "Разложение на множители",
    "НОД и НОК"
  ];

  return (
    <div className="max-w-4xl mx-auto px-6 py-10">
      <Link href="/topics" className="text-primary font-bold flex items-center gap-2 mb-6 hover:-translate-x-1 transition-transform">
        <span>⬅️</span> Назад к темам
      </Link>
      
      <h1 className="text-3xl font-bold text-slate-900 mb-8 text-left">Натуральные числа: что будем решать?</h1>
      
      <div className="grid gap-4">
        <Link href={`/practice/mixed-${params.id}`} className="p-6 bg-gradient-to-r from-primary to-indigo-400 text-white rounded-3xl shadow-lg shadow-indigo-100 flex justify-between items-center group">
          <div>
            <h3 className="text-xl font-bold">🚀 Смешанные задания</h3>
            <p className="opacity-90">Случайные 25 задач из всех подтем</p>
          </div>
          <span className="text-2xl group-hover:translate-x-2 transition-transform">🔥</span>
        </Link>

        <div className="grid gap-4 mt-4">
          {subtopics.map((item, i) => (
            <Link key={i} href={`/practice/${i}`} className="p-6 bg-white border border-slate-100 rounded-3xl hover:border-primary transition-all flex justify-between items-center group">
              <span className="text-lg font-bold text-slate-700">{item}</span>
              <span className="w-10 h-10 bg-slate-50 rounded-full flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">➡️</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
