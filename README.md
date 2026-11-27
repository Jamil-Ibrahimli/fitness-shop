# FORMA — магазин спортивного питания

Статический сайт-витрина: Vite + React + TypeScript, CSS Modules. Бэкенда нет, заказ оформляется через WhatsApp.

```bash
npm install
npm run dev      # локально
npm run build    # сборка в dist/
npm run lint
```

## Где менять данные

Всё лежит в `src/data/`:

| Файл | Что внутри |
| --- | --- |
| `store.ts` | Название, город, описание, **номер WhatsApp**, соцсети, часы работы |
| `products.ts` | Товары, категории, подписи статусов |
| `guides.ts` | Гайды (статьи) |
| `faq.ts` | Вопросы и ответы |
| `types.ts` | Типы всех данных |

### Добавить товар

Скопируй любой объект в массиве `products` и поменяй поля. Обязательные: `slug` (латиница через дефис — станет адресом `/catalog/<slug>`), `name`, `brand`, `category`, `status`, `price`, `short`, `note`.

- `status`: `'in-stock'` — в наличии, `'preorder'` — под заказ 5–7 дней, `'soon'` — скоро в наличии.
- `variants`: выбор перед заказом, например `{ label: 'вкус', values: ['Шоколад', 'Ваниль'] }`. Попадает в сообщение WhatsApp.
- `isHit: true` — товар попадёт в «Хиты» на главной.

### Фото товаров

Положи файл в `public/images/products/` и укажи путь в поле `image`, например `'/images/products/my-protein.webp'`. Если файла нет, показывается фирменная заглушка.

Лучше всего: WebP или JPG, вертикальный формат 4:5 (например 800×1000), белый фон, вес до 150 КБ.

## Деплой на Netlify

- Build command: `npm run build`
- Publish directory: `dist`
- `public/_redirects` уже настроен для SPA-роутинга.
