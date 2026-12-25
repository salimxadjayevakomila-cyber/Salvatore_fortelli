# Salvatore Fortelli: sayt

## Vercel ga qo‘yish
1. vercel.com/drop ni oching va shu zipni tashlang, Deploy bosing.
2. Chiqqan manzilni Instagram bio ga qo‘ying.

Buyurtmalar savatdan to‘g‘ri Telegramga keladi. Supabase va .env kerak emas.

## Keyin admin panelga ham tushsin desangiz
src/orders.js da ADMIN_PANEL = true qiling va VITE_SUPABASE_URL, VITE_SUPABASE_KEY
qiymatlarini .env ga va Vercel > Settings > Environment Variables ga yozib, qayta deploy qiling.

## O‘zgartirish joylari (src/catalog.js)
- SHOP: telefon, Telegram, Instagram nik, manzil
- SIZES: o‘lchamlar
- products: narxlar (price), eski narx (oldPrice, chegirma bo‘lmasa null)

Yangi palto: rasmni public/products/<slug>.webp qilib qo‘ying va products ga qator qo‘shing.
O‘sha rasmni admin loyihasining public/products papkasiga ham qo‘ying.

## Kompyuterda ishga tushirish
npm install
npm run dev
