# MongoDB React Node Shop

Навчальний інтернет-магазин: фронтенд на **React**, бекенд на **Node.js + Express**, дані зберігаються в **MongoDB Atlas**.

## Можливості

- Список товарів з бази MongoDB з пагінацією та сортуванням за ціною.
- Перегляд окремого товару.
- Додавання, редагування та видалення товарів (CRUD).
- Ціна зберігається як `Decimal128`, щоб не втрачати точність.
- Реєстрація та вхід із JWT-токеном (паролі хешуються через `bcryptjs`).

## Технології

| Частина  | Стек                                                    |
| -------- | ------------------------------------------------------- |
| Фронтенд | React 16, React Router 4, axios, Create React App 5     |
| Бекенд   | Node.js, Express 4, офіційний драйвер MongoDB 7         |
| База     | MongoDB Atlas                                           |
| Безпека  | jsonwebtoken 9, bcryptjs, секрети в `.env`              |

## Структура

```
backend/
  app.js            # Express server, starts after the DB connection is ready
  db.js             # Single shared MongoDB connection (initDb / getDb)
  routes/
    products.js     # CRUD + pagination for products
    auth.js         # Signup / login with JWT
  images/           # Product images served at /images
  .env.example      # Template for backend secrets
src/
  pages/            # Products list, single product, edit product, auth
  components/       # UI components, including Pagination
```

## Запуск

Потрібен **Node.js 20.6+**: бекенд читає `.env` через вбудований прапорець `--env-file`.

1. Встановити залежності:
   ```bash
   npm install
   ```
2. Створити файл із секретами:
   ```bash
   cp backend/.env.example backend/.env
   ```
   і вписати у `backend/.env` свої значення:
   - `MONGODB_URI` — рядок підключення до MongoDB Atlas (назва бази йде після останнього `/`);
   - `JWT_SECRET` — будь-який довгий випадковий рядок.
3. Запустити бекенд (http://localhost:3100):
   ```bash
   npm run start:server
   ```
4. В окремому терміналі запустити фронтенд (http://localhost:3000):
   ```bash
   npm start
   ```

## API

| Метод    | Шлях                  | Опис                                                     |
| -------- | --------------------- | -------------------------------------------------------- |
| `GET`    | `/products?page=N`    | Сторінка товарів: `{ products, totalCount, pageSize }`   |
| `GET`    | `/products/:id`       | Один товар                                               |
| `POST`   | `/products`           | Додати товар                                             |
| `PATCH`  | `/products/:id`       | Оновити товар                                            |
| `DELETE` | `/products/:id`       | Видалити товар                                           |
| `POST`   | `/signup`             | Реєстрація, повертає JWT                                 |
| `POST`   | `/login`              | Вхід, повертає JWT                                       |

## Що зроблено поверх стартового проєкту

- **Оновлено залежності для сучасного Node.js:** `react-scripts` 1 → 5 (webpack 5) і `jsonwebtoken` 8 → 9. Старі версії не запускались на нових версіях Node.
- **Підключено MongoDB:** одне спільне з'єднання на весь сервер через `db.js`, сервер стартує тільки після підключення до бази.
- **Товари перенесено з тестового масиву в базу:** повний CRUD через драйвер MongoDB.
- **Пагінація:** бекенд віддає сторінку товарів і загальну кількість, фронтенд показує кнопки сторінок (адаптивні, зручні для телефона).
- **Секрети винесено в `backend/.env`:** рядок підключення і JWT-секрет більше не зберігаються в коді, `.env` додано в `.gitignore`.
