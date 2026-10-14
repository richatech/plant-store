import { useEffect, useRef, useState } from 'react'
import { FaLeaf, FaShoppingCart, FaUser } from 'react-icons/fa'

export default function LandingHeader({
  onOpenSignIn,
  onOpenCart,
  onShopNow,
  onCategoryClick,
  categoryOrder,
  selectedCategory,
  cartCount,
  isLoggedIn,
  user,
  onLogout,
}) {
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false)
  const userMenuRef = useRef(null)

  useEffect(() => {
    if (!isLoggedIn || !isUserMenuOpen) return

    const handleClickOutside = (event) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setIsUserMenuOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isLoggedIn, isUserMenuOpen])

  const handleUserClick = () => {
    if (!isLoggedIn) {
      onOpenSignIn()
      return
    }

    setIsUserMenuOpen((value) => !value)
  }

  return (
    <header className="fixed left-1/2 top-4 z-50 w-[calc(100%-1.5rem)] max-w-7xl -translate-x-1/2 rounded-full border border-[#1a4d3e] bg-[#173c2d] shadow-[0_12px_30px_rgba(20,33,27,0.08)] backdrop-blur-md">
      <nav className="mx-auto flex items-center justify-between px-4 py-1 md:px-6 md:py-1.5">
        <div className="flex items-center gap-3 text-[#edf6ee]">
          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#3a685d] bg-[#edf6ee] text-lg font-semibold text-[#173c2d] shadow-sm">
            V
          </div>
          <div>
            <div className="text-lg font-semibold tracking-[0.2em] text-[#edf6ee]">VERDANT</div>
          </div>
        </div>

        <div className="hidden items-center gap-8 text-sm text-[#d6e9dc] md:flex">
          {categoryOrder.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => onCategoryClick(category)}
              className={`transition hover:text-[#ffffff] ${selectedCategory === category ? 'font-semibold text-[#ffffff]' : ''}`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="relative flex items-center gap-1.5">
          <div ref={userMenuRef} className="relative">
            <button
              type="button"
              aria-label={isLoggedIn ? 'Open account menu' : 'Sign in'}
              onClick={handleUserClick}
              className="group relative hidden h-11 w-11 items-center justify-center text-[#edf6ee] transition hover:text-[#ffffff] md:inline-flex"
            >
              <FaUser size={16} />
              <span className="pointer-events-none absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#102417] px-2.5 py-1 text-[10px] font-medium text-white opacity-0 shadow-lg transition group-hover:opacity-100 sm:left-[55%]">
                {isLoggedIn ? 'Account' : 'Sign in'}
              </span>
            </button>

            {isLoggedIn && isUserMenuOpen && (
              <div className="absolute right-0 top-full mt-2 w-56 overflow-hidden rounded-2xl border border-[#dfe6df] bg-[#f9f7f3] shadow-[0_18px_40px_rgba(20,33,27,0.14)]">
                <div className="border-b border-[#e5e2dc] px-3 py-3">
                  <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-stone-500">Signed in</p>
                  <p className="mt-2 truncate text-sm font-semibold text-stone-900">{user?.email || 'Plant lover'}</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onLogout?.()
                    setIsUserMenuOpen(false)
                  }}
                  className="w-full px-3 py-3 text-left text-sm font-medium text-[#173c2d] transition hover:bg-[#eef5ef]"
                >
                  Log out
                </button>
              </div>
            )}
          </div>

          <button
            type="button"
            aria-label="Open cart"
            onClick={onOpenCart}
            className="group relative inline-flex h-11 w-11 items-center justify-center text-[#edf6ee] transition hover:text-[#ffffff]"
          >
            <FaShoppingCart size={16} />
            {cartCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#173c2d] px-1 text-[10px] font-bold text-[#edf6ee]">
                {cartCount}
              </span>
            )}
            <span className="pointer-events-none absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#102417] px-2.5 py-1 text-[10px] font-medium text-white opacity-0 shadow-lg transition group-hover:opacity-100 sm:left-[55%]">
              Cart
            </span>
          </button>

          <button
            type="button"
            aria-label="Shop now"
            onClick={onShopNow}
            className="group relative inline-flex h-11 w-11 items-center justify-center text-[#edf6ee] transition hover:text-[#ffffff]"
          >
            <FaLeaf size={16} />
            <span className="pointer-events-none absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#102417] px-2.5 py-1 text-[10px] font-medium text-white opacity-0 shadow-lg transition group-hover:opacity-100 sm:left-[55%]">
              Shop now
            </span>
          </button>
        </div>
      </nav>
    </header>
  )
}
