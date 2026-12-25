// ---------------------------------------------------------------
// DO‘KON SOZLAMALARI — shu yerni o‘zingiznikiga to‘g‘rilang
// ---------------------------------------------------------------
export const SHOP = {
  phone: '+998903198938',
  phoneText: '+998 90 319 89 38',
  // Telegram username bo‘lsa shuni yozing (@ siz), masalan: 'salvatore_uz'
  telegram: '+998903198938',
  // Instagram nikingiz (masalan: 'salvatore_uz') yoki to‘liq linki
  instagram: 'salvatore_fortelli',
  address: 'Abu Saxiy, Toshkent',
  map: 'https://www.google.com/maps/search/?api=1&query=Abu+Saxiy+Toshkent',
}

// Do‘konda bor o‘lchamlar
export const SIZES = ['46', '48', '50', '52', '54', '56']
export const NO_SIZE = 'Bilmayman'

// PALTO TURLARI
export const types = {
  yoqa: {
    label: 'MO‘YNA YOQALI',
    name: 'Mo‘yna yoqali palto',
    text: 'Qaytarma mo‘yna yoqa, tugmalari yashirin, ikki yon cho‘ntak.',
  },
  latskan: {
    label: 'MO‘YNA LATSKANLI',
    name: 'Mo‘yna latskanli palto',
    text: 'Keng mo‘yna latskan, bir bortli, ikki yon cho‘ntak.',
  },
  tik: {
    label: 'TIK YOQALI',
    name: 'Tik yoqali palto',
    text: 'Tik yoqa, ichki qismi zamokli, ko‘krak va yon cho‘ntaklar.',
  },
  bort: {
    label: 'IKKI BORTLI',
    name: 'Ikki bortli palto',
    text: 'Ikki bortli, olti tugmali. Ichida zamokli yengil qavat, yengida tasma.',
  },
}

// RANGLAR (filtr uchun)
export const colors = {
  qora: { label: 'Qora', hex: '#17171a' },
  kok: { label: 'Ko‘k', hex: '#27335c' },
  kulrang: { label: 'Kulrang', hex: '#6b6d76' },
  jigarrang: { label: 'Jigarrang', hex: '#4d3b31' },
  tuyarang: { label: 'Tuyarang', hex: '#a9794f' },
  bej: { label: 'Bej', hex: '#a08c85' },
}

// MAHSULOTLAR
// Rasm: public/products/<slug>.webp
// tag: faqat haqiqatan kerak bo‘lsa yozing, masalan 'ENG KO‘P SOTILGAN'
// Chegirma bo‘lmasa: oldPrice: null
export const products = [
  { id: 1, slug: 'moyna-yoqali-qora', type: 'yoqa', color: 'qora', colorName: 'Qora', hex: '#17171a', fabric: 'Sidirg‘a mato', price: 1800000, oldPrice: null, tag: '' },
  { id: 2, slug: 'moyna-yoqali-toq-kok', type: 'yoqa', color: 'kok', colorName: 'To‘q ko‘k', hex: '#1a2140', fabric: 'Sidirg‘a mato', price: 1800000, oldPrice: null, tag: '' },
  { id: 3, slug: 'moyna-yoqali-toq-kulrang', type: 'yoqa', color: 'kulrang', colorName: 'To‘q kulrang', hex: '#3f414b', fabric: 'Melanj mato', price: 1800000, oldPrice: null, tag: '' },
  { id: 4, slug: 'moyna-latskanli-toq-kok', type: 'latskan', color: 'kok', colorName: 'To‘q ko‘k', hex: '#1a2140', fabric: 'Sidirg‘a mato', price: 1800000, oldPrice: null, tag: '' },
  { id: 5, slug: 'moyna-latskanli-kok-melanj', type: 'latskan', color: 'kok', colorName: 'Ko‘k melanj', hex: '#27335c', fabric: 'Melanj mato', price: 1800000, oldPrice: null, tag: '' },
  { id: 6, slug: 'moyna-latskanli-kok-yelochka', type: 'latskan', color: 'kok', colorName: 'Ko‘k yelochka', hex: '#2b3663', fabric: 'Yelochka naqshli mato', price: 1800000, oldPrice: null, tag: '' },
  { id: 7, slug: 'moyna-latskanli-toq-kulrang', type: 'latskan', color: 'kulrang', colorName: 'To‘q kulrang', hex: '#3f414b', fabric: 'Sidirg‘a mato', price: 1800000, oldPrice: null, tag: '' },
  { id: 8, slug: 'moyna-latskanli-kulrang-melanj', type: 'latskan', color: 'kulrang', colorName: 'Kulrang melanj', hex: '#62646d', fabric: 'Mayda naqshli mato', price: 1800000, oldPrice: null, tag: '' },
  { id: 9, slug: 'moyna-latskanli-kulrang-fakturali', type: 'latskan', color: 'kulrang', colorName: 'Kulrang fakturali', hex: '#6b6d76', fabric: 'Bo‘rtma fakturali mato', price: 1800000, oldPrice: null, tag: '' },
  { id: 10, slug: 'tik-yoqali-qora', type: 'tik', color: 'qora', colorName: 'Qora', hex: '#17171a', fabric: 'Sidirg‘a mato', price: 2100000, oldPrice: null, tag: '' },
  { id: 11, slug: 'tik-yoqali-toq-kok', type: 'tik', color: 'kok', colorName: 'To‘q ko‘k', hex: '#1a2140', fabric: 'Sidirg‘a mato', price: 2100000, oldPrice: null, tag: '' },
  { id: 12, slug: 'tik-yoqali-toq-kulrang', type: 'tik', color: 'kulrang', colorName: 'To‘q kulrang', hex: '#3f414b', fabric: 'Melanj mato', price: 2100000, oldPrice: null, tag: '' },
  { id: 13, slug: 'tik-yoqali-jigarrang', type: 'tik', color: 'jigarrang', colorName: 'To‘q jigarrang', hex: '#4a3d34', fabric: 'Melanj mato', price: 2100000, oldPrice: null, tag: '' },
  { id: 14, slug: 'tik-yoqali-tuyarang', type: 'tik', color: 'tuyarang', colorName: 'Tuyarang (camel)', hex: '#a9794f', fabric: 'Sidirg‘a mato', price: 2100000, oldPrice: null, tag: '' },
  { id: 15, slug: 'ikki-bortli-qora', type: 'bort', color: 'qora', colorName: 'Qora', hex: '#17171a', fabric: 'Sidirg‘a mato', price: 2100000, oldPrice: null, tag: '' },
  { id: 16, slug: 'ikki-bortli-kok', type: 'bort', color: 'kok', colorName: 'Ko‘k', hex: '#43507f', fabric: 'Melanj mato', price: 2100000, oldPrice: null, tag: '' },
  { id: 17, slug: 'ikki-bortli-kulrang-yelochka', type: 'bort', color: 'kulrang', colorName: 'Kulrang yelochka', hex: '#55575f', fabric: 'Yelochka naqshli mato', price: 2100000, oldPrice: null, tag: '' },
  { id: 18, slug: 'ikki-bortli-jigarrang', type: 'bort', color: 'jigarrang', colorName: 'Jigarrang', hex: '#54402f', fabric: 'Sidirg‘a mato', price: 2100000, oldPrice: null, tag: '' },
  { id: 19, slug: 'ikki-bortli-toq-kok-yelochka', type: 'bort', color: 'kok', colorName: 'To‘q ko‘k yelochka', hex: '#232c52', fabric: 'Yelochka naqshli mato', price: 2100000, oldPrice: null, tag: '' },
  { id: 20, slug: 'ikki-bortli-toq-jigarrang-yelochka', type: 'bort', color: 'jigarrang', colorName: 'To‘q jigarrang yelochka', hex: '#2f2526', fabric: 'Yelochka naqshli mato', price: 2100000, oldPrice: null, tag: '' },
  { id: 21, slug: 'ikki-bortli-bej-yelochka', type: 'bort', color: 'bej', colorName: 'Bej yelochka', hex: '#a08c85', fabric: 'Yelochka naqshli mato', price: 2100000, oldPrice: null, tag: '' },
].map((product) => ({
  ...product,
  name: types[product.type].name,
  image: `/products/${product.slug}.webp`,
}))

export const money = (price) =>
  String(price).replace(/\B(?=(\d{3})+$)/g, '\u00a0') + '\u00a0so‘m'

export const telegramLink = (text) =>
  `https://t.me/${SHOP.telegram}?text=${encodeURIComponent(text)}`
