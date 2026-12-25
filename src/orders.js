// Buyurtmani bazaga yuboradi. Uni admin panel (alohida loyiha) ko‘rsatadi.
const URL_ = import.meta.env.VITE_SUPABASE_URL
// Supabase kalitni har xil nom bilan beradi, hammasi to‘g‘ri keladi
const KEY =
  import.meta.env.VITE_SUPABASE_KEY ||
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_DEFAULT_KEY ||
  import.meta.env.VITE_SUPABASE_ANON_KEY

// false: savatdan buyurtma to‘g‘ri Telegramga ketadi.
// true: saytda forma ham chiqadi va buyurtma admin panelga tushadi (.env kerak).
const ADMIN_PANEL = false

export const connected = ADMIN_PANEL && Boolean(URL_ && KEY)

let clientPromise

// Buyurtma raqamini qaytaradi
export async function createOrder(order) {
  clientPromise ??= import('@supabase/supabase-js').then(({ createClient }) =>
    createClient(URL_, KEY, { auth: { persistSession: false } })
  )
  try {
    const { data, error } = await (await clientPromise).rpc('create_order', {
      payload: order,
    })
    if (error) throw error
    return data
  } catch (error) {
    clientPromise = undefined
    throw error
  }
}
