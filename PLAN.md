Название проекта: Emerald Craft Construction
Тип: Современный Landing Page (Сайт-визитка) для строительного бизнеса в Ирландии.
Цель: Генерация лидов, демонстрация портфолио, доверие (Trust).

🛠 Технический стек (The Foundation)
Framework: Next.js 14 (App Router)

Language: TypeScript (Strict mode)

Styling: Tailwind CSS + Shadcn/UI

Icons: Lucide-react

i18n: Мультиязычность (English - default, Irish/Gaeilge, Russian)

Animations: Framer Motion (плавные появления)

Form: React Hook Form + Zod (валидация)

📋 Техническое задание (Промпт для реализации)
Prompt:
Реализуй проект "Emerald Craft Construction" на Next.js 14. Код должен быть чистым, модульным и легко расширяемым.

1. Архитектура и i18n
Создай систему локализации для трех языков: English (EN), Irish (GA), Russian (RU).

Все текстовые константы должны храниться в отдельном словаре translations.json или объекте locales.ts.

Реализуй переключатель языков (Language Switcher) в Header.

2. Адаптивный дизайн (Mobile-First)
Дизайн должен быть современным: Slate-900 (основной темный), Amber-500 (акцентный "строительный" желтый/оранжевый), White (фон).

Полная адаптивность: от iPhone SE до 4K мониторов.

3. Структура страницы
Header: Sticky, логотип, меню (Services, Portfolio, Contact), Language Switcher.

Hero Section: Сильный заголовок, подзаголовок про "Fully Insured & Certified in Ireland", кнопка "Get a Quote".

Trust Bar: Иконки/логотипы: Safe Electric, CIRI, Insurance Coverage.

Services: Сетка карточек с услугами (Renovations, Extensions, Roofing, Carpentry).

Portfolio: Секция с галереей работ. Реализуй один компонент "Before/After" (слайдер сравнения).

Testimonials: Блок с отзывами и локацией клиента (например, "Dublin 15").

Contact Form: Поля (Name, Phone, Service, Message) с валидацией через Zod.

Footer: Eircode, ссылки на соцсети, WhatsApp кнопка.

4. Технические детали
Используй Lucide-react для иконок.

Добавь плавную анимацию появления блоков при скролле с помощью Framer Motion.

Все изображения должны быть оптимизированы через next/image.

Выдай структуру папок и код основных файлов: layout.tsx, page.tsx, компоненты секций и логику перевода.

🚀 План деплоя (Deployment Guide)
Repository: Создать приватный репозиторий на GitHub.

Hosting: Использовать Vercel (выбрать регион сервера Dublin, Ireland для минимального пинга).

Domain:

Купить домен .ie на Blacknight или Letshost.

Прописать DNS записи Vercel в панели домена.

Security: Vercel автоматически выдаст бесплатный SSL (HTTPS).

WhatsApp Integration: Прямая ссылка вида https://wa.me/353XXXXXXXXX для мгновенной связи.

💡 Советы по контенту для Ирландии
Insurance: Обязательно добавь текст "Public Liability Insurance up to €6.5m" — это критически важно для ирландских заказчиков.

Gaeilge: Использование ирландского (даже в меню) — это +100 к лояльности местных жителей.

SEO: Основной упор на ключевые слова: Build, Renovation, Dublin, Eircode, Attic Conversion.