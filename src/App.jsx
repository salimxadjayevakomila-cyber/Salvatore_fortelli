import { useEffect, useRef, useState } from 'react'
import {
  Search,
  ShoppingBag,
  Menu,
  X,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Camera,
  Send,
  Phone,
  MapPin,
  Share2,
  Plus,
  Minus,
  Trash2,
} from 'lucide-react'
import {
  SHOP,
  SIZES,
  NO_SIZE,
  types,
  colors,
  products,
  money,
  telegramLink,
} from './catalog'
import { connected, createOrder } from './orders'

// SHOP.instagram ga nik ham (salvatore_uz), to‘liq link ham yozsa bo‘ladi
const instagramNick = SHOP.instagram
  .trim()
  .replace(/^(https?:\/\/)?(www\.)?instagram\.com\/?/, '')
  .replace(/^@/, '')
  .split(/[/?]/)[0]
const instagramUrl = `https://www.instagram.com/${instagramNick ? `${instagramNick}/` : ''}`

// ‘ ’ ' ` belgilarini olib tashlaymiz: "ko'k" deb yozsa ham "Ko‘k" topiladi
const normalize = (text) => text.toLowerCase().replace(/[‘’ʻʼ'`]/g, '')

const productLink = (product) =>
  `${window.location.origin}${window.location.pathname}?p=${product.slug}`

const productFromUrl = () => {
  const slug = new URLSearchParams(window.location.search).get('p')
  return products.find((product) => product.slug === slug) || null
}

const loadCart = () => {
  try {
    const saved = JSON.parse(localStorage.getItem('sf-cart')) || []
    return saved.filter(
      (item) =>
        products.some((product) => product.id === item.id) && item.quantity > 0
    )
  } catch {
    return []
  }
}

// Oyna ochiq turganda: orqa fon qimirlamaydi, Esc yopadi, fokus qaytadi
function useDialog(onClose) {
  const closeButton = useRef(null)
  const close = useRef(onClose)

  useEffect(() => {
    close.current = onClose
  })

  useEffect(() => {
    const before = document.activeElement
    const overflow = document.body.style.overflow
    const onKey = (e) => e.key === 'Escape' && close.current()

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    closeButton.current?.focus({ preventScroll: true })

    return () => {
      document.body.style.overflow = overflow
      window.removeEventListener('keydown', onKey)
      before?.focus?.({ preventScroll: true })
    }
  }, [])

  return closeButton
}

function ColorDot({ hex, className = '' }) {
  return (
    <span
      className={`inline-block shrink-0 rounded-full border border-black/10 ${className}`}
      style={{ backgroundColor: hex }}
    />
  )
}

// RANG VA O‘LCHAM TANLASH
function ProductOptions({ product, onSelect, size, onSize, sizeError }) {
  const variants = products.filter((item) => item.type === product.type)

  return (
    <>
      <p className="mt-6 text-[13px]">
        Rang: <b>{product.colorName}</b>
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        {variants.map((item) => (
          <button
            key={item.id}
            onClick={() => onSelect(item)}
            aria-label={item.colorName}
            aria-pressed={item.id === product.id}
            title={item.colorName}
            className={`h-[72px] w-[54px] overflow-hidden border-2 transition ${
              item.id === product.id
                ? 'border-black'
                : 'border-transparent hover:border-neutral-300'
            }`}
          >
            <img
              src={item.image}
              alt=""
              className="h-full w-full object-cover object-top"
            />
          </button>
        ))}
      </div>

      <p className="mt-6 text-[13px]">O‘lchamni tanlang</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {[...SIZES, NO_SIZE].map((item) => (
          <button
            key={item}
            onClick={() => onSize(item)}
            aria-pressed={size === item}
            className={`h-11 min-w-[48px] border px-3 text-[13px] transition ${
              size === item
                ? 'border-black bg-black text-white'
                : 'border-neutral-300 hover:border-black'
            }`}
          >
            {item}
          </button>
        ))}
      </div>
      <p
        role="status"
        className={`mt-3 min-h-[20px] text-[13px] ${
          sizeError ? 'text-red-700' : 'text-neutral-600'
        }`}
      >
        {sizeError && 'Avval o‘lchamni tanlang. Bilmasangiz “Bilmayman”ni bosing.'}
        {size === NO_SIZE &&
          'Savatda bo‘y va vazningizni yozasiz, o‘lchamni biz aytamiz.'}
      </p>
    </>
  )
}

// TEZ QO‘SHISH: kartadan turib rang, o‘lcham va sonini tanlash
function QuickAdd({ product: first, onClose, onAdd }) {
  const closeButton = useDialog(onClose)
  const [product, setProduct] = useState(first)
  const [size, setSize] = useState('')
  const [sizeError, setSizeError] = useState(false)
  const [quantity, setQuantity] = useState(1)

  const add = () => {
    if (!size) {
      setSizeError(true)
      return
    }
    onAdd(product, size, quantity)
  }

  return (
    <div
      className="fixed inset-0 z-[60] flex items-end justify-center bg-black/50 md:items-center md:p-8"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Savatga qo‘shish"
        onClick={(e) => e.stopPropagation()}
        className="flex sheet-h w-full flex-col bg-white text-[#171717] md:max-w-[480px]"
      >
        <div className="min-h-0 flex-1 overflow-y-auto p-5 pb-2">
          <div className="flex gap-4">
            <img
              src={product.image}
              alt={`${product.name}, ${product.colorName}`}
              className="h-[132px] w-[92px] shrink-0 bg-neutral-100 object-cover object-top"
            />
            <div className="min-w-0 flex-1 pt-1">
              <h2 className="serif text-[22px] leading-tight">{product.name}</h2>
              <p className="mt-2 text-[16px] font-semibold">
                {money(product.price)}
              </p>
              {product.oldPrice && (
                <p className="text-[12px] text-neutral-500 line-through">
                  {money(product.oldPrice)}
                </p>
              )}
            </div>
            <button
              ref={closeButton}
              onClick={onClose}
              aria-label="Yopish"
              className="-mr-2 -mt-2 flex h-11 w-11 shrink-0 items-center justify-center"
            >
              <X size={21} />
            </button>
          </div>

          <ProductOptions
            product={product}
            onSelect={setProduct}
            size={size}
            onSize={(value) => {
              setSize(value)
              setSizeError(false)
            }}
            sizeError={sizeError}
          />
        </div>

        <div className="flex gap-2 border-t border-neutral-200 p-3">
          <div className="flex h-12 items-center border border-neutral-300">
            <button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              disabled={quantity === 1}
              aria-label="Kamaytirish"
              className="flex h-full w-11 items-center justify-center disabled:opacity-35"
            >
              <Minus size={15} />
            </button>
            <span className="w-6 text-center text-[14px]">{quantity}</span>
            <button
              onClick={() => setQuantity(Math.min(99, quantity + 1))}
              aria-label="Ko‘paytirish"
              className="flex h-full w-11 items-center justify-center"
            >
              <Plus size={15} />
            </button>
          </div>
          <button
            onClick={add}
            className="h-12 flex-1 bg-black px-4 text-[13px] font-semibold text-white transition hover:bg-neutral-800"
          >
            Savatga qo‘shish
          </button>
        </div>
      </div>
    </div>
  )
}

// MAHSULOT OYNASI
function ProductModal({ product, onClose, onSelect, onAdd }) {
  const closeButton = useDialog(onClose)
  const [size, setSize] = useState('')
  const [sizeError, setSizeError] = useState(false)
  const [copied, setCopied] = useState(false)

  const add = () => {
    if (!size) {
      setSizeError(true)
      return
    }
    onAdd(product, size)
  }

  const share = async () => {
    const url = productLink(product)
    try {
      if (navigator.share) {
        await navigator.share({ title: product.name, url })
      } else {
        await navigator.clipboard.writeText(url)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
      }
    } catch {
      // foydalanuvchi bekor qildi
    }
  }

  const question = [
    'Assalomu alaykum! Shu palto haqida so‘ramoqchi edim:',
    `${product.name} — ${product.colorName}`,
    size && size !== NO_SIZE ? `O‘lcham: ${size}` : '',
    productLink(product),
  ]
    .filter(Boolean)
    .join('\n')

  return (
    <div
      className="fixed inset-0 z-[60] flex items-end justify-center bg-black/50 md:items-center md:p-8"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`${product.name}, ${product.colorName}`}
        onClick={(e) => e.stopPropagation()}
        className="relative flex screen-h w-full flex-col bg-white text-[#171717] md:h-auto md:max-h-[90vh] md:max-w-[940px]"
      >
        <button
          ref={closeButton}
          onClick={onClose}
          aria-label="Yopish"
          className="absolute right-3 top-3 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white shadow"
        >
          <X size={20} />
        </button>

        <div className="min-h-0 flex-1 overflow-y-auto md:grid md:grid-cols-[minmax(0,430px)_1fr]">
          <img
            src={product.image}
            alt={`${product.name}, ${product.colorName}`}
            className="h-[56vh] w-full bg-neutral-100 object-contain md:sticky md:top-0 md:h-[min(90vh,764px)] md:object-cover md:object-top"
          />

          <div className="px-5 pb-6 pt-6 md:px-10 md:py-12">
            <h2 className="serif text-[30px] leading-tight md:pr-8 md:text-[36px]">
              {product.name}
            </h2>

            <div className="mt-3 flex flex-wrap items-baseline gap-3">
              <span className="text-[18px] font-semibold">
                {money(product.price)}
              </span>
              {product.oldPrice && (
                <span className="text-[13px] text-neutral-500 line-through">
                  {money(product.oldPrice)}
                </span>
              )}
            </div>

            <p className="mt-4 text-[14px] leading-6 text-neutral-600">
              {types[product.type].text} {product.fabric}.
            </p>

            <ProductOptions
              product={product}
              onSelect={onSelect}
              size={size}
              onSize={(value) => {
                setSize(value)
                setSizeError(false)
              }}
              sizeError={sizeError}
            />

            <button
              onClick={share}
              className="mt-4 inline-flex min-h-11 items-center gap-2 text-[13px] text-neutral-600 hover:text-black"
            >
              <Share2 size={16} strokeWidth={1.5} />
              {copied ? 'Link nusxalandi' : 'Linkni ulashish'}
            </button>
          </div>
        </div>

        <div className="flex gap-2 border-t border-neutral-200 bg-white p-3 md:justify-end md:p-4">
          <a
            href={telegramLink(question)}
            target="_blank"
            rel="noreferrer"
            className="flex h-12 items-center justify-center gap-2 border border-black px-4 text-[13px] font-medium md:px-6"
          >
            <Send size={16} strokeWidth={1.5} /> So‘rash
          </a>
          <button
            onClick={add}
            className="h-12 flex-1 bg-black px-4 text-[13px] font-semibold text-white transition hover:bg-neutral-800 md:max-w-[280px]"
          >
            Savatga qo‘shish
          </button>
        </div>
      </div>
    </div>
  )
}

// SAVAT OYNASI
const emptyForm = { name: '', phone: '+998 ', address: '', note: '' }

// "90 123 45 67" ham, "+998901234567" ham bo‘laveradi. Noto‘g‘ri bo‘lsa null
const cleanPhone = (text) => {
  const digits = text.replace(/\D/g, '')
  if (digits.length === 9) return `+998${digits}`
  if (digits.startsWith('998')) return digits.length === 12 ? `+${digits}` : null
  return text.trim().startsWith('+') && digits.length >= 10 && digits.length <= 15
    ? `+${digits}`
    : null
}

const newRequestId = () =>
  '10000000-1000-4000-8000-100000000000'.replace(/[018]/g, (c) =>
    (c ^ (crypto.getRandomValues(new Uint8Array(1))[0] & (15 >> (c / 4)))).toString(16)
  )

function Field({ label, error, as: Tag = 'input', ...props }) {
  return (
    <label className="mt-5 block text-[13px]">
      {label}
      <Tag
        aria-invalid={Boolean(error)}
        className={`mt-2 block w-full border px-3 py-3 text-[16px] outline-none focus:border-black ${
          error ? 'border-red-700' : 'border-neutral-300'
        }`}
        {...props}
      />
      {error && <span className="mt-1 block text-red-700">{error}</span>}
    </label>
  )
}

function CartDrawer({ cart, onClose, onQuantity, onOpenProduct, onOrdered }) {
  const closeButton = useDialog(onClose)
  const [step, setStep] = useState('cart') // cart > form > done
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [sending, setSending] = useState(false)
  const [failed, setFailed] = useState('')
  const [orderId, setOrderId] = useState(null)
  const requestId = useRef(null)
  const [height, setHeight] = useState('')
  const [weight, setWeight] = useState('')

  const items = cart.map((item) => ({
    ...products.find((product) => product.id === item.id),
    ...item,
  }))
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const needsSize = items.some((item) => item.size === NO_SIZE)

  const message = [
    'Assalomu alaykum! Buyurtma bermoqchiman:',
    '',
    ...items.map(
      (item, index) =>
        `${index + 1}. ${item.name} — ${item.colorName}\n` +
        `O‘lcham: ${item.size === NO_SIZE ? 'bilmayman' : item.size}, ${item.quantity} dona, ${money(item.price * item.quantity)}\n` +
        productLink(item)
    ),
    '',
    `Jami: ${money(total)}`,
    needsSize && height ? `Bo‘yim: ${height} sm` : null,
    needsSize && weight ? `Vaznim: ${weight} kg` : null,
  ]
    .filter((line) => line !== null && line !== false)
    .join('\n')

  const setField = (key) => (e) => {
    setForm({ ...form, [key]: e.target.value })
    setErrors({ ...errors, [key]: '' })
  }

  const inRange = (value, min, max) =>
    !value || (Number(value) >= min && Number(value) <= max)

  const submit = async (e) => {
    e.preventDefault()
    if (sending) return

    const phone = cleanPhone(form.phone)
    const found = {
      name: form.name.trim().length < 2 ? 'Ismingizni yozing' : '',
      phone: phone ? '' : 'Raqamni to‘liq yozing: +998 90 123 45 67',
      height: needsSize && !inRange(height, 50, 250) ? 'Bo‘yni sm da yozing' : '',
      weight: needsSize && !inRange(weight, 20, 300) ? 'Vaznni kg da yozing' : '',
    }
    setErrors(found)
    if (Object.values(found).some(Boolean)) return

    setSending(true)
    setFailed('')
    requestId.current ??= newRequestId()

    try {
      const id = await createOrder({
        request_id: requestId.current,
        name: form.name.trim(),
        phone,
        address: form.address.trim(),
        note: form.note.trim(),
        height: needsSize && height ? Number(height) : null,
        weight: needsSize && weight ? Number(weight) : null,
        items: items.map((item) => ({
          slug: item.slug,
          name: item.name,
          color: item.colorName,
          size: item.size,
          quantity: item.quantity,
          price: item.price,
        })),
      })
      setOrderId(id)
      setStep('done')
      onOrdered()
    } catch (error) {
      setFailed(
        error?.message === 'too_many'
          ? 'Bu raqamdan ko‘p buyurtma keldi. Telegramda yozing.'
          : 'Buyurtma yuborilmadi. Qayta urinib ko‘ring yoki Telegramda yozing.'
      )
    } finally {
      setSending(false)
    }
  }

  return (
    <div
      className="fixed inset-0 z-[60] flex justify-end bg-black/50"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Savat"
        onClick={(e) => e.stopPropagation()}
        className="flex screen-h w-full max-w-[430px] flex-col bg-white text-[#171717]"
      >
        <div className="flex items-center justify-between border-b border-neutral-200 py-3 pl-5 pr-3">
          <h2 className="serif text-[26px]">
            {step === 'cart' ? 'Savat' : 'Buyurtma'}
          </h2>
          <button
            ref={closeButton}
            onClick={onClose}
            aria-label="Yopish"
            className="flex h-11 w-11 items-center justify-center"
          >
            <X size={21} />
          </button>
        </div>

        {step === 'done' ? (
          <div className="flex flex-1 flex-col justify-center px-8" role="status">
            <p className="serif text-[32px] leading-tight">
              Rahmat, buyurtmangiz qabul qilindi.
            </p>
            <p className="mt-5 text-[15px]">
              Buyurtma raqami: <b>{orderId}</b>
            </p>
            <p className="mt-2 text-[14px] leading-6 text-neutral-600">
              Tasdiqlash uchun o‘zimiz siz bilan bog‘lanamiz.
            </p>
            <button
              onClick={onClose}
              className="mt-8 h-12 bg-black px-7 text-[13px] font-semibold text-white"
            >
              Saytga qaytish
            </button>
          </div>
        ) : step === 'form' && items.length > 0 ? (
          <form onSubmit={submit} noValidate className="flex min-h-0 flex-1 flex-col">
            <div className="min-h-0 flex-1 overflow-y-auto px-5 pb-6">
              <Field
                label="Ismingiz"
                autoComplete="name"
                maxLength={80}
                value={form.name}
                onChange={setField('name')}
                error={errors.name}
              />
              <Field
                label="Telefon raqamingiz"
                type="tel"
                autoComplete="tel"
                maxLength={24}
                value={form.phone}
                onChange={setField('phone')}
                error={errors.phone}
              />
              {needsSize && (
                <>
                  <div className="grid grid-cols-2 gap-3">
                    <Field
                      label="Bo‘yingiz (sm)"
                      inputMode="numeric"
                      maxLength={3}
                      value={height}
                      onChange={(e) => setHeight(e.target.value.replace(/\D/g, ''))}
                      error={errors.height}
                    />
                    <Field
                      label="Vazningiz (kg)"
                      inputMode="numeric"
                      maxLength={3}
                      value={weight}
                      onChange={(e) => setWeight(e.target.value.replace(/\D/g, ''))}
                      error={errors.weight}
                    />
                  </div>
                  <p className="mt-2 text-[13px] text-neutral-600">
                    O‘lchamingizni aniqlashimiz uchun.
                  </p>
                </>
              )}
              <Field
                label="Manzil (ixtiyoriy)"
                autoComplete="street-address"
                maxLength={300}
                value={form.address}
                onChange={setField('address')}
              />
              <Field
                label="Izoh (ixtiyoriy)"
                as="textarea"
                rows={3}
                maxLength={500}
                value={form.note}
                onChange={setField('note')}
              />
            </div>

            <div className="border-t border-neutral-200 p-5">
              <div className="flex items-baseline justify-between">
                <span className="text-[14px]">Jami</span>
                <span className="text-[18px] font-semibold">{money(total)}</span>
              </div>
              {failed && (
                <p role="alert" className="mt-3 text-[13px] leading-5 text-red-700">
                  {failed}
                </p>
              )}
              <button
                disabled={sending}
                className="mt-4 h-[52px] w-full bg-black text-[14px] font-semibold text-white transition hover:bg-neutral-800 disabled:opacity-60"
              >
                {sending ? 'Yuborilmoqda…' : 'Buyurtmani yuborish'}
              </button>
              {failed && (
                <a
                  href={telegramLink(message)}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 flex h-12 items-center justify-center gap-2 border border-black text-[13px]"
                >
                  <Send size={16} strokeWidth={1.5} /> Telegramda yuborish
                </a>
              )}
              <button
                type="button"
                onClick={() => setStep('cart')}
                className="mt-2 h-11 w-full text-[13px]"
              >
                Savatga qaytish
              </button>
            </div>
          </form>
        ) : items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-5 px-8 text-center">
            <p className="text-[14px] text-neutral-600">Savat hozircha bo‘sh.</p>
            <button
              onClick={onClose}
              className="h-12 border border-black px-7 text-[13px]"
            >
              Paltolarni ko‘rish
            </button>
          </div>
        ) : (
          <>
            <div className="min-h-0 flex-1 overflow-y-auto px-5">
              {items.map((item) => (
                <div
                  key={`${item.id}-${item.size}`}
                  className="flex gap-4 border-b border-neutral-200 py-5"
                >
                  <button
                    onClick={() => onOpenProduct(item)}
                    aria-label={`${item.name}, ${item.colorName}`}
                    className="h-[112px] w-[78px] shrink-0 bg-neutral-100"
                  >
                    <img
                      src={item.image}
                      alt=""
                      className="h-full w-full object-cover object-top"
                    />
                  </button>

                  <div className="flex min-w-0 flex-1 flex-col">
                    <p className="text-[14px] font-medium">{item.name}</p>
                    <p className="mt-1 text-[13px] text-neutral-600">
                      {item.colorName},{' '}
                      {item.size === NO_SIZE
                        ? 'o‘lcham aniqlanadi'
                        : `${item.size}-o‘lcham`}
                    </p>

                    <div className="mt-auto flex items-center justify-between gap-2">
                      <div className="flex items-center border border-neutral-300">
                        <button
                          onClick={() => onQuantity(item, item.quantity - 1)}
                          aria-label={
                            item.quantity === 1 ? 'O‘chirish' : 'Kamaytirish'
                          }
                          className="flex h-10 w-10 items-center justify-center"
                        >
                          {item.quantity === 1 ? (
                            <Trash2 size={15} strokeWidth={1.5} />
                          ) : (
                            <Minus size={15} />
                          )}
                        </button>
                        <span className="w-6 text-center text-[13px]">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => onQuantity(item, item.quantity + 1)}
                          aria-label="Ko‘paytirish"
                          className="flex h-10 w-10 items-center justify-center"
                        >
                          <Plus size={15} />
                        </button>
                      </div>
                      <span className="whitespace-nowrap text-[13px] font-semibold">
                        {money(item.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}

              {!connected && needsSize && (
                <div className="pb-6">
                  <div className="grid grid-cols-2 gap-3">
                    <Field
                      label="Bo‘yingiz (sm)"
                      inputMode="numeric"
                      maxLength={3}
                      value={height}
                      onChange={(e) => setHeight(e.target.value.replace(/\D/g, ''))}
                    />
                    <Field
                      label="Vazningiz (kg)"
                      inputMode="numeric"
                      maxLength={3}
                      value={weight}
                      onChange={(e) => setWeight(e.target.value.replace(/\D/g, ''))}
                    />
                  </div>
                  <p className="mt-2 text-[13px] text-neutral-600">
                    O‘lchamingizni aniqlashimiz uchun.
                  </p>
                </div>
              )}
            </div>

            <div className="border-t border-neutral-200 p-5">
              <div className="flex items-baseline justify-between">
                <span className="text-[14px]">Jami</span>
                <span className="text-[18px] font-semibold">{money(total)}</span>
              </div>
              {connected ? (
                <>
                  <button
                    onClick={() => setStep('form')}
                    className="mt-4 h-[52px] w-full bg-black text-[14px] font-semibold text-white transition hover:bg-neutral-800"
                  >
                    Buyurtma berish
                  </button>
                  <a
                    href={telegramLink(message)}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2 flex h-[52px] items-center justify-center gap-2 border border-black text-[14px] font-semibold transition hover:bg-black hover:text-white"
                  >
                    <Send size={17} strokeWidth={1.5} /> Telegramda buyurtma berish
                  </a>
                </>
              ) : (
                // Baza ulanmaguncha buyurtma Telegram orqali keladi
                <a
                  href={telegramLink(message)}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 flex h-[52px] items-center justify-center gap-2 bg-black text-[14px] font-semibold text-white transition hover:bg-neutral-800"
                >
                  <Send size={17} strokeWidth={1.5} /> Telegramda buyurtma berish
                </a>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  )
}

// FOOTER
function Footer({ footerRef, onType }) {
  const contacts = [
    {
      icon: Phone,
      label: 'Telefon',
      value: SHOP.phoneText,
      href: `tel:${SHOP.phone}`,
    },
    {
      icon: Send,
      label: 'Telegram',
      value: 'Yozish',
      href: telegramLink('Assalomu alaykum! Paltolar haqida so‘ramoqchi edim.'),
    },
    {
      icon: Camera,
      label: 'Instagram',
      value: instagramNick ? `@${instagramNick}` : 'Sahifamiz',
      href: instagramUrl,
    },
    { icon: MapPin, label: 'Manzil', value: SHOP.address, href: SHOP.map },
  ]
  const link =
    'inline-flex min-h-11 items-center text-[15px] text-neutral-300 transition hover:text-white'

  return (
    <footer ref={footerRef} className="overflow-hidden bg-[#0d0d0f] text-white">
      <div className="container">
        {/* ALOQA */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4">
          {contacts.map(({ icon: Icon, label, value, href }) => (
            <a
              key={label}
              href={href}
              {...(href.startsWith('http') && { target: '_blank', rel: 'noreferrer' })}
              className="group flex items-center gap-4 border-b border-white/15 py-6 lg:py-10"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/30 transition group-hover:bg-white group-hover:text-black">
                <Icon size={19} strokeWidth={1.5} />
              </span>
              <span className="min-w-0">
                <span className="block text-[13px] text-neutral-400">{label}</span>
                <span className="mt-1 block break-words text-[16px] font-medium">
                  {value}
                </span>
              </span>
            </a>
          ))}
        </div>

        {/* HAVOLALAR */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 py-14 md:grid-cols-[2fr_1fr_1fr] md:py-20">
          <div className="col-span-2 md:col-span-1">
            <p className="serif max-w-[420px] text-[30px] leading-[1.2] md:text-[38px]">
              Zamonaviy kiyimlar. Betakror uslub.
            </p>
            <a
              href="#products"
              className="mt-7 inline-flex h-12 items-center gap-3 bg-white px-6 text-[14px] font-semibold text-black transition hover:bg-neutral-200"
            >
              Paltolarni ko‘rish <ArrowRight size={16} />
            </a>
          </div>

          <nav aria-label="Katalog">
            <h2 className="mb-2 text-[14px] text-neutral-400">Katalog</h2>
            <ul>
              {Object.entries(types).map(([key, type]) => (
                <li key={key}>
                  <a href="#products" onClick={() => onType(key)} className={link}>
                    {type.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Sayt bo‘limlari">
            <h2 className="mb-2 text-[14px] text-neutral-400">Ma’lumot</h2>
            <ul>
              <li>
                <a href="#collection" className={link}>Yangi to‘plam</a>
              </li>
              <li>
                <a href="#buyurtma" className={link}>Buyurtma berish</a>
              </li>
              <li>
                <a href="#about" className={link}>Biz haqimizda</a>
              </li>
            </ul>
          </nav>
        </div>

        <div className="flex flex-col gap-1 border-t border-white/15 py-5 text-[13px] text-neutral-400 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} Salvatore Fortelli. Barcha huquqlar
            himoyalangan.
          </p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex min-h-11 items-center gap-2 self-start transition hover:text-white md:self-auto"
          >
            Yuqoriga <ArrowUp size={15} strokeWidth={1.5} />
          </button>
        </div>

        {/* KATTA NOM: har qanday ekranda chetdan chetgacha */}
        <svg
          viewBox="0 0 1000 118"
          aria-hidden="true"
          className="serif block w-full text-white/90"
        >
          <text
            x="0"
            y="122"
            textLength="1000"
            fontSize="146"
            fontWeight="700"
            fill="currentColor"
          >
            SALVATORE
          </text>
        </svg>
      </div>
    </footer>
  )
}

export default function App() {
  const [cart, setCart] = useState(loadCart)
  const [cartOpen, setCartOpen] = useState(false)
  const [quickProduct, setQuickProduct] = useState(null)
  const [openProduct, setOpenProduct] = useState(productFromUrl)
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [activeType, setActiveType] = useState('')
  const [activeColor, setActiveColor] = useState('')
  const [searchText, setSearchText] = useState('')

  // Savat sahifa yangilansa ham saqlanadi
  useEffect(() => {
    try {
      localStorage.setItem('sf-cart', JSON.stringify(cart))
    } catch {
      // xotira yopiq bo‘lsa savat faqat shu sahifada ishlaydi
    }
  }, [cart])

  // Telefondagi "orqaga" tugmasi mahsulot oynasini yopadi, saytdan chiqarmaydi
  useEffect(() => {
    const onPopState = () => setOpenProduct(productFromUrl())
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  const showProduct = (product) => {
    const url = new URL(window.location.href)
    url.searchParams.set('p', product.slug)
    if (openProduct) {
      window.history.replaceState(window.history.state, '', url)
    } else {
      window.history.pushState({ product: true }, '', url)
    }
    setCartOpen(false)
    setOpenProduct(product)
  }

  const closeProduct = () => {
    setOpenProduct(null)
    if (window.history.state?.product) {
      window.history.back()
    } else {
      const url = new URL(window.location.href)
      url.searchParams.delete('p')
      window.history.replaceState(null, '', url)
    }
  }

  const addToCart = (product, size, quantity = 1) => {
    setCart((current) => {
      const same = (item) => item.id === product.id && item.size === size

      if (current.some(same)) {
        return current.map((item) =>
          same(item) ? { ...item, quantity: Math.min(99, item.quantity + quantity) } : item
        )
      }

      return [...current, { id: product.id, size, quantity }]
    })
    if (openProduct) closeProduct()
    setQuickProduct(null)
    setCartOpen(true)
  }

  const changeQuantity = (target, quantity) => {
    setCart((current) =>
      current
        .map((item) =>
          item.id === target.id && item.size === target.size
            ? { ...item, quantity }
            : item
        )
        .filter((item) => item.quantity > 0)
    )
  }

  // Footer ko‘ringanda suzuvchi Telegram tugmasi yashirinadi: u yerda aloqa bor
  const footer = useRef(null)
  const [footerSeen, setFooterSeen] = useState(false)
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) =>
      setFooterSeen(entry.isIntersecting)
    )
    observer.observe(footer.current)
    return () => observer.disconnect()
  }, [])

  const resetFilters = () => {
    setActiveType('')
    setActiveColor('')
    setSearchText('')
  }

  const words = normalize(searchText).split(/\s+/).filter(Boolean)

  const filteredProducts = products.filter((product) => {
    const text = normalize(
      `${product.name} ${product.colorName} ${colors[product.color].label} ${product.fabric}`
    )

    return (
      (!activeType || product.type === activeType) &&
      (!activeColor || product.color === activeColor) &&
      words.every((word) => text.includes(word))
    )
  })

  const cartCount = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  )

  return (
    <div className="min-h-screen bg-white text-[#171717]">

      
      {/* HEADER */}
      <header className="sticky top-0 z-50 border-b border-neutral-200 bg-white/95 backdrop-blur">
        <div className="container flex h-[82px] items-center justify-between">

          <button
            className="-ml-3 flex h-11 w-11 items-center justify-center lg:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menyu"
          >
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>

          <nav className="hidden items-center gap-8 text-[11px] font-semibold tracking-[1.5px] lg:flex">
            <a href="#collection" className="hover:text-neutral-500">
              YANGI TO‘PLAM
            </a>
            <a href="#products" className="hover:text-neutral-500">
              KATALOG
            </a>
            <a href="#about" className="hover:text-neutral-500">
              BIZ HAQIMIZDA
            </a>
          </nav>

          <a href="#" className="absolute left-1/2 -translate-x-1/2 text-center">
            <div className="serif text-[24px] font-bold tracking-[3px]">
              SALVATORE
            </div>
            <div className="mt-[-2px] text-[9px] tracking-[7px]">
              FORTELLI
            </div>
          </a>

          <div className="-mr-3 flex items-center">
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="flex h-11 w-11 items-center justify-center"
              aria-label="Qidirish"
            >
              <Search size={20} strokeWidth={1.5} />
            </button>

            <button
              onClick={() => setCartOpen(true)}
              className="relative flex h-11 w-11 items-center justify-center"
              aria-label={`Savat, ${cartCount} ta mahsulot`}
            >
              <ShoppingBag size={21} strokeWidth={1.5} />
              {cartCount > 0 && (
                <span className="absolute right-1 top-1 flex h-[17px] w-[17px] items-center justify-center rounded-full bg-black text-[10px] text-white">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {searchOpen && (
          <div className="border-t border-neutral-200 px-5 py-4">
            <input
              placeholder="Mahsulotlarni qidirish..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.target.blur()
                  document.getElementById('products')?.scrollIntoView()
                }
              }}
              enterKeyHint="search"
              className="w-full border-b border-black py-2 text-[16px] outline-none"
              autoFocus
            />
          </div>
        )}

        {menuOpen && (
          <div className="border-t border-neutral-200 bg-white px-5 py-3 lg:hidden">
            <div className="flex flex-col text-[14px] font-medium tracking-[1.5px] [&>a]:flex [&>a]:min-h-12 [&>a]:items-center">
              <a href="#collection" onClick={() => setMenuOpen(false)}>
                YANGI TO‘PLAM
              </a>
              <a href="#products" onClick={() => setMenuOpen(false)}>
                KATALOG
              </a>
              <a href="#about" onClick={() => setMenuOpen(false)}>
                BIZ HAQIMIZDA
              </a>
            </div>
          </div>
        )}
      </header>

      {/* BOSH SAHIFA */}
      <section
        id="collection"
        className="relative h-[580px] overflow-hidden bg-neutral-900 lg:h-[690px]"
      >
        <img
          src="/images/bosh-sahifa.webp"
          alt="Yangi erkaklar kiyimlari to‘plami"
          className="absolute inset-0 h-full w-full object-cover object-left"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/55 to-black/10 md:bg-none" />

        <div className="container relative flex h-full items-end pb-12 md:pb-16 lg:pb-24">
          <div className="max-w-[650px] text-white md:ml-[47%] lg:ml-[42%]">
            <p className="mb-4 text-[12px] tracking-[3px]">
              2026 / YANGI MAVSUM
            </p>

            <h1 className="serif text-[clamp(36px,11.4vw,54px)] leading-[1.08] md:text-[52px] lg:text-[64px] xl:text-[82px]">
              O‘z uslubingni
              <br />
              yarat.
            </h1>

            <p className="mt-6 max-w-[350px] text-[15px] leading-6 text-white/85">
              Zamonaviy erkaklar uchun kundalik kiyimlar.
              Oddiylik, qulaylik va o‘ziga xos uslub.
            </p>

            <a
              href="#products"
              className="mt-8 inline-flex min-h-[52px] items-center gap-8 border border-white px-7 text-[12px] tracking-[1.5px] transition hover:bg-white hover:text-black"
            >
              TO‘PLAMNI KO‘RISH <ArrowRight size={16} />
            </a>
          </div>
        </div>

        <div className="absolute bottom-7 right-8 hidden text-[10px] tracking-[2px] text-white/80 md:block">
          01 — 04
        </div>
      </section>

      {/* KIRISH */}
      <section className="container py-14 text-center md:py-28">
        <p className="text-[10px] tracking-[4px] text-neutral-500">
          SALVATORE FORTELLI
        </p>

        <h2 className="serif mx-auto mt-5 max-w-[750px] text-[34px] leading-tight md:text-[49px]">
          Kamroq, ammo yaxshiroq.
          <br />
          Haqiqiy uslub o‘zini namoyon qiladi.
        </h2>

        <p className="mx-auto mt-6 max-w-[470px] text-[13px] leading-7 text-neutral-500">
          Zamonaviy erkaklar uchun puxta tanlangan kiyimlar.
          Klassik dizayn, nafis detallar va kundalik qulaylik.
        </p>
      </section>

    

      {/* MAHSULOTLAR */}
      <section id="products" className="container scroll-mt-[60px] pb-16 pt-6 md:py-28">
        <div className="mb-10 flex flex-col justify-between gap-7 md:flex-row md:items-end">
          <div>
            <p className="text-[10px] tracking-[3px] text-neutral-500">
              SIZ UCHUN TANLANDI
            </p>
            <h2 className="serif mt-3 text-[39px] md:text-[52px]">
              Yangi mahsulotlar
            </h2>
          </div>

          <a
            href="#products"
            onClick={resetFilters}
            className="flex items-center gap-2 text-[10px] tracking-[2px]"
          >
            BARCHASINI KO‘RISH <ArrowUpRight size={16} />
          </a>
        </div>

        {/* TURI BO‘YICHA */}
        <div className="flex gap-6 overflow-x-auto border-b border-neutral-200">
          {[['', 'BARCHASI'], ...Object.entries(types).map(([key, type]) => [key, type.label])].map(
            ([key, label]) => (
              <button
                key={key}
                onClick={() => setActiveType(key)}
                aria-pressed={activeType === key}
                className={`shrink-0 border-b-2 py-3 text-[12px] tracking-[1px] transition ${
                  activeType === key
                    ? 'border-black font-bold text-black'
                    : 'border-transparent text-neutral-500 hover:text-black'
                }`}
              >
                {label}
              </button>
            )
          )}
        </div>

        {/* RANGI BO‘YICHA */}
        <div className="mb-8 mt-5 flex flex-wrap items-center gap-2">
          {Object.entries(colors).map(([key, color]) => {
            const available = products.some(
              (product) =>
                product.color === key &&
                (!activeType || product.type === activeType)
            )

            return (
              <button
                key={key}
                onClick={() => setActiveColor(activeColor === key ? '' : key)}
                aria-pressed={activeColor === key}
                disabled={!available && activeColor !== key}
                className={`flex h-10 items-center gap-2 rounded-full border pl-2 pr-4 text-[12px] transition disabled:opacity-35 ${
                  activeColor === key
                    ? 'border-black bg-black text-white'
                    : 'border-neutral-300 hover:border-black disabled:hover:border-neutral-300'
                }`}
              >
                <ColorDot hex={color.hex} className="h-6 w-6" />
                {color.label}
              </button>
            )
          })}
          <span className="ml-auto text-[12px] text-neutral-500" role="status">
            {filteredProducts.length} ta palto
          </span>
        </div>

        {/* MAHSULOTLAR RO‘YXATI */}
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4">
          {filteredProducts.map((product) => (
            <article key={product.id} className="product-card group">
              <button
                onClick={() => showProduct(product)}
                className="block w-full cursor-pointer text-left"
              >
                <div className="relative aspect-[2/3] overflow-hidden bg-neutral-100">
                  <img
                    src={product.image}
                    alt={`${product.name}, ${product.colorName}`}
                    loading="lazy"
                    className="product-image h-full w-full object-cover object-top"
                  />

                  {product.tag && (
                    <span className="absolute left-3 top-3 bg-white px-3 py-2 text-[9px] tracking-[1.5px]">
                      {product.tag}
                    </span>
                  )}
                </div>

                <h3 className="mt-4 text-[13px] font-medium md:text-[14px]">
                  {product.name}
                </h3>

                <p className="mt-2 flex items-center gap-2 text-[12px] text-neutral-600">
                  <ColorDot hex={product.hex} className="h-3 w-3" />
                  {product.colorName}
                </p>

                <span className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1">
                  <span className="text-[13px] font-semibold">
                    {money(product.price)}
                  </span>

                  {product.oldPrice && (
                    <span className="text-[11px] text-neutral-500 line-through">
                      {money(product.oldPrice)}
                    </span>
                  )}
                </span>
              </button>

              <button
                onClick={() => setQuickProduct(product)}
                aria-label={`Savatga qo‘shish: ${product.name}, ${product.colorName}`}
                className="mt-4 flex h-11 w-full items-center justify-center gap-2 border border-black text-[12px] font-medium transition hover:bg-black hover:text-white"
              >
                <ShoppingBag size={15} strokeWidth={1.5} /> Savatga qo‘shish
              </button>
            </article>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="py-16 text-center">
            <p className="text-sm text-neutral-600">Bunday palto topilmadi.</p>
            <button
              onClick={resetFilters}
              className="mt-5 h-11 border border-black px-6 text-[13px]"
            >
              Filtrni tozalash
            </button>
          </div>
        )}
      </section>

      {/* QANDAY BUYURTMA BERILADI */}
      <section id="buyurtma" className="scroll-mt-[82px] border-t border-neutral-200">
        <div className="container py-16 md:py-24">
          <h2 className="serif text-[34px] md:text-[44px]">
            Qanday buyurtma beriladi
          </h2>

          <ol className="mt-10 grid gap-8 md:grid-cols-3 md:gap-12">
            {[
              ['Paltoni tanlang', 'Turi va rangi bo‘yicha ajrating, rasmini bosib yaqindan ko‘ring.'],
              ['O‘lchamni belgilang', 'Bilmasangiz, bo‘y va vazningizni yozing, o‘lchamni biz aytamiz.'],
              connected
                ? ['Raqamingizni qoldiring', 'Buyurtma darrov bizga tushadi, tasdiqlash uchun o‘zimiz bog‘lanamiz.']
                : ['Telegramda yuboring', 'Buyurtma matni tayyor bo‘ladi. Qolganini o‘sha yerda kelishamiz.'],
            ].map(([title, text], index) => (
              <li key={title} className="flex gap-5">
                <span className="serif text-[34px] leading-none text-neutral-400">
                  {index + 1}
                </span>
                <div>
                  <h3 className="text-[15px] font-semibold">{title}</h3>
                  <p className="mt-2 text-[14px] leading-6 text-neutral-600">
                    {text}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-12 flex flex-wrap gap-3">
            <a
              href={SHOP.map}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-12 items-center gap-2 border border-black px-5 text-[13px] transition hover:bg-black hover:text-white"
            >
              <MapPin size={16} strokeWidth={1.5} /> {SHOP.address}
            </a>
            <a
              href={`tel:${SHOP.phone}`}
              className="inline-flex h-12 items-center gap-2 border border-black px-5 text-[13px] transition hover:bg-black hover:text-white"
            >
              <Phone size={16} strokeWidth={1.5} /> {SHOP.phoneText}
            </a>
          </div>
        </div>
      </section>

      {/* BREND HAQIDA */}
      <section id="about" className="grid md:grid-cols-2">
        <div className="relative min-h-[420px] overflow-hidden bg-neutral-100 md:min-h-[640px] lg:min-h-[780px]">
          <img
            src="/images/biz-haqimizda.webp"
            alt="Moda va uslub"
            className="h-full w-full object-cover object-top md:absolute md:inset-0"
          />
        </div>

        <div className="flex flex-col justify-center bg-[#f5f5f3] px-5 py-14 md:px-10 md:py-20 lg:px-20">
          <p className="text-[10px] tracking-[3px] text-neutral-500">
            BIZNING FALSAFAMIZ
          </p>

          <h2 className="serif mt-6 text-[38px] leading-tight lg:text-[55px]">
            Oddiylik —
            <br />
            bu haqiqiy
            <br />
            nafislik.
          </h2>

          <p className="mt-7 max-w-[380px] text-[13px] leading-7 text-neutral-500">
            Biz haqiqiy uslub baland ovozga muhtoj emasligiga ishonamiz.
            Har bir mahsulot qulaylik, sifat va zamonaviy dizayn
            asosida tanlanadi.
          </p>

          <a
            href="#products"
            className="mt-9 flex items-center gap-3 text-[10px] tracking-[2px]"
          >
            KO‘PROQ MA'LUMOT <ArrowRight size={16} />
          </a>
        </div>
      </section>

      {/* INSTAGRAM */}
      <section className="container py-14 text-center md:py-28">
        <p className="text-[10px] tracking-[3px] text-neutral-500">
          BIZ BILAN BIRGA BO‘LING
        </p>

        <h2 className="serif mt-4 text-[38px] md:text-[48px]">
          Bizning dunyomiz.
        </h2>

        <p className="mt-4 text-[13px] text-neutral-500">
          Yangi to‘plamlar va yangiliklarni kuzatib boring.
        </p>

        <a
          href={instagramUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-8 inline-flex items-center gap-3 border border-black px-7 py-4 text-[10px] tracking-[2px] transition hover:bg-black hover:text-white"
        >
          <Camera size={16} /> INSTAGRAMDA KUZATING
        </a>
      </section>

      <Footer
        footerRef={footer}
        onType={(type) => {
          resetFilters()
          setActiveType(type)
        }}
      />

      {/* TELEGRAM TUGMASI */}
      {!openProduct && !cartOpen && !quickProduct && !footerSeen && (
        <a
          href={telegramLink('Assalomu alaykum! Paltolar haqida so‘ramoqchi edim.')}
          target="_blank"
          rel="noreferrer"
          aria-label="Telegramda yozish"
          className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full border border-white/30 bg-black text-white shadow-lg"
        >
          <Send size={21} strokeWidth={1.5} />
        </a>
      )}

      {openProduct && (
        <ProductModal
          product={openProduct}
          onClose={closeProduct}
          onSelect={showProduct}
          onAdd={addToCart}
        />
      )}

      {quickProduct && (
        <QuickAdd
          product={quickProduct}
          onClose={() => setQuickProduct(null)}
          onAdd={addToCart}
        />
      )}

      {cartOpen && (
        <CartDrawer
          cart={cart}
          onClose={() => setCartOpen(false)}
          onQuantity={changeQuantity}
          onOpenProduct={showProduct}
          onOrdered={() => setCart([])}
        />
      )}
    </div>
  )
}
