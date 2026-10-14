export default function ProductDetailPage({ product, onBack, onAddToCart, onOpenCart }) {
  if (!product) return null

  return (
    <div className="min-h-screen bg-[#f5f1ea] text-stone-900">
      <div className="mx-auto max-w-6xl px-6 py-8 md:px-10">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 rounded-full border border-[#d8d0c8] bg-white px-4 py-2 text-sm font-medium text-stone-700 shadow-sm transition hover:bg-stone-50"
        >
          ← Back to shop
        </button>
      </div>

      <main className="mx-auto grid max-w-6xl gap-10 px-6 pb-20 md:grid-cols-2 md:px-10">
        <div className="overflow-hidden rounded-4xl border border-[#e5dfd7] bg-white shadow-[0_30px_80px_rgba(23,33,28,0.04)]">
          <img src={product.image} alt={product.name} className="h-full min-h-105 w-full object-cover" />
        </div>

        <div className="flex flex-col justify-center">
          <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-[#496b5d]">{product.category}</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-[-0.07em] text-stone-900 md:text-5xl">
            {product.name}
          </h1>

          <div className="mt-5 flex items-center gap-3">
            <span className="rounded-full bg-[#edf6ee] px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#1d4d3f]">
              {product.tag}
            </span>
            <span className="text-sm font-medium text-stone-600">★ {product.rating} customer rating</span>
          </div>

          <div className="mt-6 text-3xl font-semibold text-stone-900">₹{product.price}</div>

          <p className="mt-6 max-w-lg text-base leading-8 text-stone-600">
            A curated statement plant chosen for its sculptural leaves, easy care, and ability to transform a room into a calmer, greener space.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <button
              type="button"
              onClick={() => onAddToCart(product)}
              className="rounded-full bg-[#173c2d] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#204a3b]"
            >
              Add to cart
            </button>
            <button
              type="button"
              onClick={onOpenCart}
              className="rounded-full border border-[#d7d0c8] bg-white px-6 py-3.5 text-sm font-semibold text-stone-700 transition hover:bg-stone-50"
            >
              View cart
            </button>
          </div>

          <div className="mt-10 grid gap-4 rounded-[28px] border border-[#e5dfd7] bg-white p-6 shadow-[0_24px_60px_rgba(23,33,28,0.04)] sm:grid-cols-3">
            <div>
              <p className="text-xs uppercase tracking-[0.24em] text-stone-500">Light</p>
              <p className="mt-2 font-medium text-stone-800">Bright, indirect</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.24em] text-stone-500">Water</p>
              <p className="mt-2 font-medium text-stone-800">Weekly</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.24em] text-stone-500">Size</p>
              <p className="mt-2 font-medium text-stone-800">Medium</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
