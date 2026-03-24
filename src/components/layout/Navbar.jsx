import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import {
  HiOutlineHeart,
  HiOutlineMenuAlt3,
  HiOutlineShoppingBag,
  HiOutlineX,
} from 'react-icons/hi'
import { useCart } from '../../hooks/useCart'

const navLinkClass = ({ isActive }) =>
  [
    'rounded-md px-3 py-2 text-sm font-medium transition-colors',
    isActive
      ? 'bg-slate-900 text-white'
      : 'text-slate-600 hover:bg-slate-200/80 hover:text-slate-900',
  ].join(' ')

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/products', label: 'Products' },
  { to: '/wishlist', label: 'Wishlist' },
  { to: '/cart', label: 'Cart' },
  { to: '/checkout', label: 'Checkout' },
  { to: '/orders', label: 'My Orders' },
]

function Badge({ count }) {
  if (!count) return null
  return (
    <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-sky-600 px-1 text-[10px] font-bold text-white">
      {count > 99 ? '99+' : count}
    </span>
  )
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const { cartItemCount, wishlist } = useCart()

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <NavLink
          to="/"
          className="flex items-center gap-2 font-semibold tracking-tight text-slate-900 transition hover:opacity-90"
          onClick={() => setMobileOpen(false)}
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-900 text-sm font-semibold text-white">
            C
          </span>
          <span className="hidden sm:inline">Cartique</span>
        </NavLink>

        <nav
          className="hidden items-center gap-1 md:flex"
          aria-label="Primary"
        >
          {navItems.map(({ to, label }) => (
            <NavLink key={to} to={to} className={navLinkClass} end={to === '/'}>
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-1 sm:gap-2">
          <NavLink
            to="/wishlist"
            className="relative hidden rounded-lg p-2 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 sm:inline-flex"
            aria-label="Wishlist"
          >
            <HiOutlineHeart className="h-6 w-6" />
            <Badge count={wishlist.length} />
          </NavLink>
          <NavLink
            to="/cart"
            className="relative inline-flex rounded-lg p-2 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
            aria-label="Cart"
          >
            <HiOutlineShoppingBag className="h-6 w-6" />
            <Badge count={cartItemCount} />
          </NavLink>

          <button
            type="button"
            className="inline-flex rounded-lg p-2 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 md:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            onClick={() => setMobileOpen((o) => !o)}
          >
            {mobileOpen ? (
              <HiOutlineX className="h-6 w-6" />
            ) : (
              <HiOutlineMenuAlt3 className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <div
          id="mobile-nav"
          className="border-t border-slate-200/80 bg-white px-4 py-3 md:hidden"
        >
          <nav className="flex flex-col gap-1" aria-label="Mobile primary">
            {navItems.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                className={navLinkClass}
                end={to === '/'}
                onClick={() => setMobileOpen(false)}
              >
                {label}
              </NavLink>
            ))}
          </nav>
        </div>
      ) : null}
    </header>
  )
}
