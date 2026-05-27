# MathKids AI - Генератор математических заданий

Современный образовательный сервис для детей, который превращает учебники в интерактивные тесты.

## 🚀 Быстрый старт

1. **Клонируйте репозиторий:**
   ```bash
   git clone https://github.com/your-username/math-kids-ai.git
   cd math-kids-ai
   ```

2. **Установите зависимости:**
   ```bash
   npm install
   ```

3. **Настройте переменные окружения:**
   - Создайте файл `.env.local`
   - Скопируйте содержимое из `.env.example` и вставьте свои ключи (OpenAI, Supabase).

4. **Запустите сервер разработки:**
   ```bash
   npm run dev
   ```
   Откройте [http://localhost:3000](http://localhost:3000)

## 🏗 Архитектура
- **Frontend:** Next.js 14, Tailwind CSS, Framer Motion.
- **Backend:** Next.js API Routes, OpenAI API.
- **Database:** Supabase (PostgreSQL).
- **Auth:** Supabase Auth.

## 📦 Deployment (Vercel)
1. Создайте новый проект на [Vercel](https://vercel.com).
2. Подключите свой GitHub репозиторий.
3. Добавьте переменные окружения из `.env.example` в настройках Vercel.
4. Нажмите **Deploy**.

## 📄 Лицензия
MIT
