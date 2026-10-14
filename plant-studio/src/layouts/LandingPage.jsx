import { useEffect, useState } from 'react'
import heroImg from '../assets/hero.jpeg'
import { fetchMockProducts } from '../lib/mockProducts'

export default function LandingPage({
  onOpenSignIn,
  onOpenCart,
  onViewProduct,
  onAddToCart,
  cartCount,
}) {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let isMounted = true

    fetchMockProducts()
      .then((data) => {
        if (isMounted) {
          setProducts(data)
        }
      })
      .finally(() => {
        if (isMounted) {
          setLoading(false)
        }
      })

    return () => {
      isMounted = false
    }
  }, [])

  return (
    <div className="min-h-screen bg-[#f5f1ea] text-stone-900">
      <section className="relative isolate overflow-hidden">
        <img
          src={heroImg}
          alt="Luxury indoor plants"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-r from-[#102417]/85 via-[#102417]/55 to-[#102417]/30" />

        <div className="relative z-10 mx-auto flex min-h-190 max-w-7xl items-center px-6 pb-16 pt-28 md:px-10 md:pt-32">
          <div className="max-w-2xl text-white">
            <p className="mb-6 inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[10px] font-medium uppercase tracking-[0.32em] text-[#eef7ee] backdrop-blur-sm">
              plant studio
            </p>

            <h1 className="text-5xl font-semibold leading-[0.9] tracking-[-0.06em] md:text-7xl">
              Bring life to your home.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-white/80 md:text-lg">
              Curated indoor greenery, sculptural planters, and mindful care essentials designed for calmer, more beautiful living.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <button
                type="button"
                onClick={() => onViewProduct(products[0])}
                className="rounded-full bg-[#d7eadb] px-7 py-3.5 text-sm font-semibold text-[#153e2d] shadow-lg shadow-[#d7eadb]/20 transition hover:bg-[#edf9ee]"
              >
                Shop collection
              </button>
              <button
                type="button"
                onClick={onOpenCart}
                className="rounded-full border border-white/30 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/10"
              >
                Explore styling
              </button>
            </div>

            <div className="mt-10 flex items-center gap-8 text-white/80">
              <div>
                <div className="text-3xl font-semibold text-white">4.9/5</div>
                <div className="text-xs uppercase tracking-[0.2em] text-white/65">Customer love</div>
              </div>
              <div>
                <div className="text-3xl font-semibold text-white">12k+</div>
                <div className="text-xs uppercase tracking-[0.2em] text-white/65">Happy homes</div>
              </div>
            </div>
          </div>

          <div className="ml-auto hidden w-105 max-w-full rounded-4xl border border-white/20 bg-white/10 p-5 shadow-2xl shadow-black/20 backdrop-blur-lg lg:block">
            <div className="overflow-hidden rounded-[26px] bg-[#edf5ef]">
              <div className="flex items-center justify-between border-b border-[#d4ddd3] px-5 py-4">
                <span className="text-sm font-medium text-stone-700">Bestseller</span>
                <span className="rounded-full bg-[#dcefe2] px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#1c543d]">
                  New
                </span>
              </div>
              <img
                src={heroImg}
                alt="Featured plant"
                className="h-72 w-full object-cover"
              />
              <div className="space-y-4 p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-[0.25em] text-stone-500">Monstera</p>
                    <h3 className="mt-2 text-2xl font-semibold text-stone-900">Luna Plant</h3>
                  </div>
                  <div className="text-xl font-semibold text-stone-900">₹128</div>
                </div>
                <button
                  type="button"
                  onClick={() => onAddToCart(products[0])}
                  className="w-full rounded-full bg-[#173c2d] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#1f4d3d]"
                >
                  Add to cart
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 md:px-10">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            ['Luxury plants', 'Hand-picked, healthy specimens sourced from trusted growers.'],
            ['Styling support', 'Create a calm, elevated atmosphere with plant styling guidance.'],
            ['Plant care', 'Easy routines, care notes, and essentials for long-lasting growth.']
          ].map(([title, text]) => (
            <div key={title} className="rounded-[28px] border border-[#e5e0d8] bg-white p-7 shadow-[0_18px_50px_rgba(23,33,28,0.04)]">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-[#edf6ee] text-xl">✦</div>
              <h3 className="text-xl font-semibold text-stone-900">{title}</h3>
              <p className="mt-3 text-sm leading-7 text-stone-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-24 md:px-10">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-[#496b5d]">Shop picks</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.06em] text-stone-900">Popular plants</h2>
          </div>
          <button type="button" className="hidden rounded-full border border-[#cfdacb] bg-white px-4 py-2 text-sm font-medium text-stone-700 transition hover:bg-[#f4f8f3] md:inline-flex">
            View all
          </button>
        </div>

        {loading ? (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <div key={index} className="animate-pulse overflow-hidden rounded-[28px] border border-[#e8e0d7] bg-white">
                <div className="h-64 bg-stone-200" />
                <div className="space-y-4 p-5">
                  <div className="h-4 w-1/3 rounded bg-stone-200" />
                  <div className="h-6 w-2/3 rounded bg-stone-200" />
                  <div className="h-4 w-1/2 rounded bg-stone-200" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {products.map((product) => (
              <article key={product.id} className="overflow-hidden rounded-[28px] border border-[#e8e0d7] bg-white shadow-[0_18px_50px_rgba(23,33,28,0.04)] transition hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(23,33,28,0.08)]">
                <div className="relative">
                  <img src={product.image} alt={product.name} className="h-64 w-full object-cover" />
                  <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#194232]">
                    {product.tag}
                  </span>
                </div>

                <div className="space-y-4 p-5">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-stone-500">{product.category}</p>
                    <span className="text-sm font-medium text-[#1d4d3f]">★ {product.rating}</span>
                  </div>

                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-xl font-semibold tracking-[-0.04em] text-stone-900">{product.name}</h3>
                    <span className="text-lg font-semibold text-stone-900">₹{product.price}</span>
                  </div>

                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={() => onViewProduct(product)}
                      className="flex-1 rounded-full border border-[#d7d0c8] bg-white px-4 py-3 text-sm font-medium text-stone-700 transition hover:bg-stone-50"
                    >
                      Details
                    </button>
                    <button
                      type="button"
                      onClick={() => onAddToCart(product)}
                      className="flex-1 rounded-full bg-[#173c2d] px-4 py-3 text-sm font-medium text-white transition hover:bg-[#1f4d3d]"
                    >
                      Add
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
