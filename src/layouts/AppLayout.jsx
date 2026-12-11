// layouts/AppLayout.jsx

import { useEffect, useState } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import { Menu, X, LogIn, UserPlus, ArrowLeft } from 'lucide-react'
import Button from '../components/Button.jsx'

function Logo({ transparent }) {
  return (
    <Link
      to="/"
      className="font-heading text-xl font-extrabold tracking-tight transition-opacity hover:opacity-80 sm:text-2xl"
      aria-label="JihYou home"
    >
      <span className={transparent ? 'text-white' : 'text-black'}>Jih</span>
      <span className="text-red-600">You</span>
    </Link>
  )
}

/**
 * Minimal header — used on auth pages (SignIn, SignUp, ForgotPassword).
 * Only shows a back button that returns to home. No logo, no auth buttons.
 */
function MinimalHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-gray-200/70 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center px-4 sm:px-6">
        <Link
          to="/"
          aria-label="Back to home"
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-gray-700 transition-colors hover:bg-gray-100 active:bg-gray-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>
      </div>
    </header>
  )
}

function AppLayout() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  // Auth pages use the minimal header
  const minimalHeader = ['/signin', '/register', '/forgot-password'].includes(
    location.pathname
  )

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 640) setMenuOpen(false)
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const transparent = !scrolled && !menuOpen

  return (
    <div className="flex min-h-screen flex-col bg-white font-sans text-gray-900 antialiased">
      {minimalHeader ? (
        <MinimalHeader />
      ) : (
        <header
          className={`sticky top-0 z-40 transition-colors duration-300 ${
            scrolled
              ? 'border-b border-gray-200/70 bg-white/90 backdrop-blur-md'
              : 'border-b border-transparent bg-transparent'
          }`}
        >
          <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4 sm:px-6">
            <Logo transparent={transparent} />

            {/* Desktop auth buttons */}
            <div className="hidden items-center gap-3 sm:flex">
              <Link to="/signin" tabIndex={-1}>
                <Button
                  variant="ghost"
                  size="md"
                  iconLeft={<LogIn className="h-4 w-4" />}
                  className={transparent ? '!text-white hover:!bg-white/10' : ''}
                >
                  Sign in
                </Button>
              </Link>
              <Link to="/register" tabIndex={-1}>
                <Button
                  variant="primary"
                  size="md"
                  iconLeft={<UserPlus className="h-4 w-4" />}
                >
                  Register
                </Button>
              </Link>
            </div>

            {/* Mobile menu toggle */}
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className={`inline-flex h-10 w-10 items-center justify-center rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 sm:hidden ${
                transparent
                  ? 'text-white hover:bg-white/10 active:bg-white/20'
                  : 'text-gray-700 hover:bg-gray-100 active:bg-gray-200'
              }`}
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>

          {/* Mobile dropdown menu */}
          <div
            id="mobile-menu"
            className={`overflow-hidden border-gray-200/70 bg-[#fbfbfc]/95 backdrop-blur-md transition-[max-height,opacity] duration-300 sm:hidden ${
              menuOpen ? 'max-h-40 border-t opacity-100' : 'max-h-0 opacity-0'
            }`}
          >
            <div className="flex flex-col gap-2 px-4 py-4">
              <Link to="/signin" tabIndex={-1} onClick={() => setMenuOpen(false)}>
                <Button
                  variant="ghost"
                  size="md"
                  iconLeft={<LogIn className="h-4 w-4" />}
                  className="w-full"
                >
                  Sign in
                </Button>
              </Link>
              <Link to="/register" tabIndex={-1} onClick={() => setMenuOpen(false)}>
                <Button
                  variant="primary"
                  size="md"
                  iconLeft={<UserPlus className="h-4 w-4" />}
                  className="w-full"
                >
                  Register
                </Button>
              </Link>
            </div>
          </div>
        </header>
      )}

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-gray-200 bg-[#fbfbfc]">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-2 px-4 py-6 text-center text-sm text-gray-500 sm:flex-row sm:px-6 sm:text-left">
          <p>
            © {new Date().getFullYear()}{' '}
            <span className="font-semibold">
              <span className="text-black">Jih</span>
              <span className="text-red-600">You</span>
            </span>{' '}
            — order food, skip the wait.
          </p>
          <p className="text-xs">
            Developed by <span className="font-semibold text-gray-700">Jihyo Patlunag</span>
          </p>
        </div>
      </footer>
    </div>
  )
}

export default AppLayout