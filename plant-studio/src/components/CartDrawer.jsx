export default function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  subtotal,
  cartCount,
  onCheckout,
  isProcessing,
}) {
  return (
    <div className={`fixed inset-0 z-50 ${isOpen ? 'pointer-events-auto' : 'pointer-events-none'}`}>
      <div
        className={`absolute inset-0 bg-[#102417]/40 transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0'
        }`}
        onClick={onClose}
      />

      <aside
        className={`absolute right-0 top-0 flex h-full w-full max-w-md flex-col border-l border-[#e6e0d8] bg-[#f9f5f1] shadow-2xl shadow-[#102417]/20 transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-[#e6e0d8] px-6 py-5">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-stone-500">Cart</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-[-0.06em] text-stone-900">
              {cartCount} item{cartCount === 1 ? '' : 's'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-[#d9d1c8] bg-white px-3 py-2 text-sm font-medium text-stone-700"
          >
            Close
          </button>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto px-6 py-5">
          {items.length === 0 ? (
            <div className="rounded-[26px] border border-dashed border-[#d7d0c8] bg-white p-6 text-center">
              <p className="text-lg font-semibold text-stone-800">Your cart is empty</p>
              <p className="mt-2 text-sm text-stone-600">Pick a few plants and they’ll appear here.</p>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.id} className="flex gap-4 rounded-3xl border border-[#e7e0d8] bg-white p-3 shadow-sm">
                <img src={item.image} alt={item.name} className="h-24 w-24 rounded-[18px] object-cover" />

                <div className="flex flex-1 flex-col justify-between">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="text-base font-semibold text-stone-900">{item.name}</h3>
                      <p className="mt-1 text-sm text-stone-500">₹{item.price}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemoveItem(item.id)}
                      className="text-xs font-medium text-stone-500 underline-offset-2 hover:underline"
                    >
                      Remove
                    </button>
                  </div>

                  <div className="mt-3 flex items-center justify-between">
                    <div className="inline-flex items-center rounded-full border border-[#d9d1c8] bg-[#f8f4f0] p-1">
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(item.id, -1)}
                        className="h-8 w-8 text-lg text-stone-700"
                      >
                        −
                      </button>
                      <span className="min-w-9 text-center text-sm font-medium text-stone-800">{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(item.id, 1)}
                        className="h-8 w-8 text-lg text-stone-700"
                      >
                        +
                      </button>
                    </div>

                    <span className="text-sm font-semibold text-stone-900">
                      ₹{(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="border-t border-[#e6e0d8] bg-white px-6 py-5">
          <div className="mb-4 flex items-center justify-between text-sm text-stone-600">
            <span>Subtotal</span>
            <span className="text-lg font-semibold text-stone-900">₹{subtotal.toFixed(2)}</span>
          </div>
          <button
            type="button"
            onClick={onCheckout}
            disabled={isProcessing || items.length === 0}
            className="w-full rounded-full bg-[#173c2d] px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-[#204a3b] disabled:cursor-not-allowed disabled:bg-[#7a8f85]"
          >
            {isProcessing ? 'Processing...' : 'Checkout'}
          </button>
        </div>
      </aside>
    </div>
  )
}
