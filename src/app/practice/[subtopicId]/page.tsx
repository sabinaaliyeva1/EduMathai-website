'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function PracticePage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isFinished, setIsFinished] = useState(false);
  const [timeLeft, setTimeLeft] = useState(600); // 10 минут

  // Заглушка данных
  const questions = [
    {
      q: "Как записывается число 'Две тысячи триста пять' в десятичной системе?",
      options: ["2035", "2305", "2350", "20035"],
      correct: 1
    },
    {
      q: "Какое из этих чисел является натуральным?",
      options: ["0", "-5", "12", "0.5"],
      correct: 2
    }
  ];

  const handleNext = () => {
    if (currentStep < questions.length - 1) {
      setCurrentStep(prev => prev + 1);
      setSelectedAnswer(null);
    } else {
      setIsFinished(true);
    }
  };

  if (isFinished) {
    return (
      <div className="max-w-2xl mx-auto px-6 py-20 text-center text-left">
        <div className="text-6xl mb-6">🎉</div>
        <h1 className="text-4xl font-bold mb-4">Отличная работа!</h1>
        <p className="text-slate-500 text-xl mb-10">Ты ответил правильно на 2 из 2 вопросов.</p>
        <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-slate-50 mb-10 text-left">
          <div className="flex justify-between items-center mb-4">
            <span className="font-bold text-lg text-left">Твой результат:</span>
            <span className="text-2xl font-black text-primary">100%</span>
          </div>
          <div className="w-full bg-slate-100 h-4 rounded-full overflow-hidden">
            <div className="bg-success h-full w-full"></div>
          </div>
        </div>
        <Link href="/dashboard" className="px-10 py-4 bg-primary text-white rounded-2xl font-bold text-lg shadow-lg">
          Вернуться в кабинет
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-6 py-10">
      {/* Header Info */}
      <div className="flex justify-between items-center mb-8">
        <div className="flex items-center gap-4">
          <Link href="/topics" className="w-10 h-10 bg-white rounded-full flex items-center justify-center border border-slate-100 shadow-sm">
            ✖️
          </Link>
          <div className="text-sm font-bold text-slate-400">
            ВОПРОС {currentStep + 1} ИЗ {questions.length}
          </div>
        </div>
        <div className="px-4 py-2 bg-amber-50 text-amber-600 rounded-xl font-bold border border-amber-100">
          ⏱️ 09:45
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-slate-100 h-3 rounded-full mb-12 overflow-hidden">
        <div 
          className="bg-primary h-full transition-all duration-500" 
          style={{ width: `${((currentStep + 1) / questions.length) * 100}%` }}
        ></div>
      </div>

      {/* Question Card */}
      <div className="bg-white p-8 md:p-12 rounded-[3rem] shadow-xl shadow-slate-200/50 border border-slate-50 mb-8">
        <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-10 leading-snug text-left">
          {questions[currentStep].q}
        </h2>

        <div className="grid gap-4">
          {questions[currentStep].options.map((opt, i) => (
            <button
              key={i}
              onClick={() => setSelectedAnswer(i)}
              className={`p-6 rounded-2xl border-2 text-left transition-all font-bold text-lg flex justify-between items-center ${
                selectedAnswer === i 
                ? 'border-primary bg-indigo-50 text-primary' 
                : 'border-slate-50 bg-slate-50 text-slate-600 hover:border-slate-200'
              }`}
            >
              {opt}
              {selectedAnswer === i && <span className="text-xl">🔹</span>}
            </button>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="flex justify-end">
        <button
          disabled={selectedAnswer === null}
          onClick={handleNext}
          className={`px-12 py-5 rounded-2xl font-bold text-xl shadow-lg transition-all ${
            selectedAnswer !== null 
            ? 'bg-primary text-white hover:scale-105 active:scale-95 shadow-indigo-200' 
            : 'bg-slate-200 text-slate-400 cursor-not-allowed'
          }`}
        >
          {currentStep === questions.length - 1 ? 'Завершить' : 'Следующий →'}
        </button>
      </div>
    </div>
  );
}
