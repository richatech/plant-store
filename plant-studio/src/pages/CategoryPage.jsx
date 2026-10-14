import { useNavigate } from 'react-router-dom'

const categoryContent = {
  'Living Room': {
    title: 'Living Room Plants',
    eyebrow: 'Room styling',
    intro:
      'Layer lush greenery into your main gathering spaces to soften corners, add height, and create a calmer everyday atmosphere.',
    accent: 'Soft foliage for everyday comfort',
    stats: [
      { label: 'Style fit', value: 'Modern + cozy' },
      { label: 'Ideal light', value: 'Bright indirect' },
      { label: 'Best picks', value: 'Monstera, Fiddle Leaf, ZZ' },
    ],
    highlights: [
      {
        title: 'Statement silhouettes',
        text: 'Tall sculptural plants balance sofas, console tables, and reading corners without making the room feel crowded.',
      },
      {
        title: 'Airy texture',
        text: 'Textured leaves create depth and softness in neutral rooms, helping living spaces feel calmer and more curated.',
      },
      {
        title: 'Easy styling',
        text: 'Pair one statement plant with a woven basket or ceramic planter to complete the room without visual clutter.',
      },
    ],
    featured: [
      { name: 'Fiddle Leaf Fig', price: '₹149', tag: 'Tall statement' },
      { name: 'Monstera Deliciosa', price: '₹128', tag: 'Bright corner' },
      { name: 'ZZ Plant', price: '₹110', tag: 'Low-light hero' },
    ],
  },
  Decor: {
    title: 'Decor & Planters',
    eyebrow: 'Styling accents',
    intro:
      'Thoughtful planters, vases, and shelf styling pieces turn greenery into finished design moments that feel polished and personal.',
    accent: 'Objects that bring the room together',
    stats: [
      { label: 'Style fit', value: 'Minimal + artisanal' },
      { label: 'Best for', value: 'Shelves, entryways, nightstands' },
      { label: 'Material mix', value: 'Ceramic, rattan, glass' },
    ],
    highlights: [
      {
        title: 'Elevated containers',
        text: 'Tattooed clay, matte ceramic, or woven baskets can turn a simple plant into a design feature on its own.',
      },
      {
        title: 'Layered styling',
        text: 'Group plants with books, candles, and textured objects to create intentional vignettes that feel collected, not crowded.',
      },
      {
        title: 'Seasonal refresh',
        text: 'Swap a few planters or styling accessories to match seasonal warmth and keep the room feeling curated year-round.',
      },
    ],
    featured: [
      { name: 'Terra Planter Set', price: '₹68', tag: 'Ceramic duo' },
      { name: 'Rattan Basket Pair', price: '₹54', tag: 'Soft texture' },
      { name: 'Glass Accent Vase', price: '₹42', tag: 'Shelf styling' },
    ],
  },
  Care: {
    title: 'Plant Care Essentials',
    eyebrow: 'Healthy growth',
    intro:
      'Support the life of every plant with thoughtful routines, smart tools, and the right mix of sunlight, hydration, and nourishment.',
    accent: 'Simple routines for thriving plants',
    stats: [
      { label: 'Care level', value: 'Easy to advanced' },
      { label: 'Routine', value: 'Water, rotate, feed' },
      { label: 'Best for', value: 'Beginners and collectors' },
    ],
    highlights: [
      {
        title: 'Light-first care',
        text: 'Understanding light direction and duration is the easiest way to keep your plants vibrant indoors all year long.',
      },
      {
        title: 'Smarter watering',
        text: 'A consistent rhythm, a moisture check, and room-friendly pots make watering far more reliable and less stressful.',
      },
      {
        title: 'Seasonal upkeep',
        text: 'Rotate, prune, and refresh soil as the seasons change to keep foliage dense, healthy, and visually balanced.',
      },
    ],
    featured: [
      { name: 'Plant Care Kit', price: '₹35', tag: 'Starter set' },
      { name: 'Humidity Spray', price: '₹22', tag: 'Leaf boost' },
      { name: 'Organic Feed', price: '₹28', tag: 'Growth support' },
    ],
  },
}

export default function CategoryPage({ category = 'Living Room' }) {
  const navigate = useNavigate()
  const content = categoryContent[category] || categoryContent['Living Room']

  return (
    <div className="min-h-screen bg-[#f7f3ee] text-stone-900">
      <main className="mx-auto max-w-7xl px-6 pb-12 pt-24 md:px-10 md:pt-28">
        <section className="overflow-hidden rounded-[30px] border border-[#e8dfd5] bg-linear-to-r from-[#edf7ee] via-[#f6f1ea] to-[#f1f4ec] shadow-[0_20px_50px_rgba(23,33,28,0.04)]">
          <div className="grid gap-8 px-6 py-8 md:grid-cols-[1.3fr_0.7fr] md:px-10 md:py-10">
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.32em] text-[#4a6f5a]">{content.eyebrow}</p>
              <h1 className="mt-4 text-4xl font-semibold tracking-[-0.06em] text-stone-900 md:text-5xl">
                {content.title}
              </h1>
              <p className="mt-5 max-w-xl text-base leading-8 text-stone-600">{content.intro}</p>

              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => navigate('/')}
                  className="rounded-full bg-[#173c2d] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#1d493b]"
                >
                  Shop collection
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/')}
                  className="rounded-full border border-[#d3d7ce] bg-white px-6 py-3 text-sm font-medium text-stone-700 transition hover:bg-[#f2f6f3]"
                >
                  Explore home
                </button>
              </div>
            </div>

            <div className="rounded-[26px] border border-[#dfe8de] bg-white/70 p-5 shadow-inner shadow-[#dfe9e0]">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-stone-500">Featured</p>
              <h2 className="mt-4 text-2xl font-semibold tracking-[-0.04em] text-stone-900">{content.accent}</h2>

              <div className="mt-6 space-y-4">
                {content.stats.map((item) => (
                  <div key={item.label} className="rounded-2xl bg-[#f3f7f2] p-4">
                    <div className="text-[10px] uppercase tracking-[0.2em] text-stone-500">{item.label}</div>
                    <div className="mt-2 text-sm font-medium text-stone-800">{item.value}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="mt-12 grid gap-6 md:grid-cols-3">
          {content.highlights.map((item) => (
            <div key={item.title} className="rounded-[28px] border border-[#e8e0d7] bg-white p-6 shadow-[0_18px_50px_rgba(23,33,28,0.04)]">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-[#edf6ee] text-xl">✦</div>
              <h3 className="text-xl font-semibold text-stone-900">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-stone-600">{item.text}</p>
            </div>
          ))}
        </section>

        <section className="mt-16">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-[#496b5d]">Collection</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.06em] text-stone-900">Handpicked for this mood</h2>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {content.featured.map((item) => (
              <article key={item.name} className="overflow-hidden rounded-[28px] border border-[#e4dccd] bg-white shadow-[0_18px_50px_rgba(23,33,28,0.04)]">
                <div className="flex h-56 items-center justify-center bg-linear-to-br from-[#edf7ee] to-[#efe9df] text-4xl text-[#234b39]">
                  🌿
                </div>
                <div className="space-y-4 p-5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-stone-500">{item.tag}</span>
                    <span className="text-lg font-semibold text-stone-900">{item.price}</span>
                  </div>
                  <h3 className="text-xl font-semibold tracking-[-0.04em] text-stone-900">{item.name}</h3>
                  <button
                    type="button"
                    onClick={() => navigate('/')}
                    className="w-full rounded-full bg-[#173c2d] px-4 py-3 text-sm font-medium text-white transition hover:bg-[#1e4d3d]"
                  >
                    View details
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}
