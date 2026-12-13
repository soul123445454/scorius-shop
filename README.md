# SCORIUS — онлайн дэлгүүр

SCORIUS (Instagram: [@scorius.store](https://www.instagram.com/scorius.store/)) брэндийн онлайн дэлгүүр.
Express + SQLite (локал) / Turso (production) дээр ажиллана. Бүх бараа Instagram постуудаас авсан.

## Боломжууд

| Хэсэг | Тайлбар |
| --- | --- |
| Дэлгүүр | Instagram маягийн grid, ангилал/хайлт шүүлтүүр, барааны цонх |
| Захиалга | Нэр, утас, размер, тэмдэглэл → банкны шилжүүлгийн мэдээлэл |
| Төлбөр | TDB IBAN `MN710004000800001234`, гүйлгээний утгаар захиалгын дугаар |
| Admin | Бараа нэмэх/засах/устгах, зураг upload, тохиргоо, хүргэлтийн текст |
| Admin | Өөрийн нууц үг солих, admin урилга/эзэмшил шилжүүлэх |
| SEO | `/p/:id` бүтээгдэхүүний хуудас, sitemap, OpenGraph |

## Локал ажиллуулах

```bash
npm install
cp .env.example .env
npm start
```

`http://localhost:3001` — дэлгүүр, `http://localhost:3001/admin` — удирдлага.

## Орчны хувьсагчид

| Түлхүүр | Тайлбар |
| --- | --- |
| `PORT` | Серверийн порт (default 3001) |
| `PUBLIC_BASE_URL` | Сайтын бүтэн хаяг (SEO, canonical) |
| `JWT_SECRET` | Session гарын үсгийн нууц |
| `OWNER_EMAIL` / `OWNER_PASSWORD` | Эхний owner эрх (зөвхөн шинэ DB дээр) |
| `TURSO_DATABASE_URL` / `TURSO_AUTH_TOKEN` | Production DB (хоосон бол локал SQLite) |
| `BANK_NAME` / `BANK_ACCOUNT` / `BANK_HOLDER` / `BANK_NOTE` | Банкны мэдээлэл |
| `DELIVERY_NOTE` | Хүргэлтийн тайлбар |

## Өгөгдлийн сан

- Локал: `data/scorius.db` (SQLite)
- Production: Turso, `scorius_` угтвартай хүснэгтүүд (`scorius_products`, `scorius_orders`, ...)
- Анхны бараа: `seed-products.json` — DB хоосон үед автоматаар оруулна
- Зураг: `public/img/ig/<shortcode>.jpg` (Instagram постын shortcode ID)

## Admin

Эхний нэвтрэх: `OWNER_EMAIL` / `OWNER_PASSWORD`. Дараа нь Admin → Тохиргоо хэсгээс нууц үгээ солино.
