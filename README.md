# Magnetic Calendar MVP

Рабочий MVP конструктора кастомных магнитных календарей.

## Что внутри

- Next.js + TypeScript + Tailwind
- Live preview календаря
- Выбор размера, цвета, шрифта
- Загрузка фото
- Добавление важных дат
- Генерация PDF превью
- Простая форма заказа
- Простая админка заказов через localStorage

## Как запустить локально

```bash
npm install
npm run dev
```

Открой:

```bash
http://localhost:3000
```

Админка:

```bash
http://localhost:3000/admin
```

## Важно

Это MVP без backend. Заказы сохраняются в localStorage браузера.

Следующий production-шаг:
- Supabase для БД
- Supabase Storage / Cloudinary для фото
- Stripe checkout
- PDF generation server-side
- email notifications
