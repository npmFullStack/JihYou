// pages/SignIn.jsx

import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Mail, Lock, Eye, EyeOff, Loader2 } from 'lucide-react'
import Button from '../components/Button.jsx'
import signinImg from '../assets/images/authImg.png'

function SignIn() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const onChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))

  const onSubmit = (e) => {
    e.preventDefault()
    setError('')

    if (!form.email || !form.password) {
      setError('Please fill in all fields.')
      return
    }

    // Simulate sign-in
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      navigate('/')
    }, 900)
  }

  return (
    <div className="grid min-h-[calc(100vh-4rem)] w-full lg:grid-cols-2">
      {/* Left: image + words (hidden on small screens) */}
      <div className="relative hidden overflow-hidden lg:flex lg:flex-col lg:justify-between">
        <img
          src={signinImg}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-b from-black/70 via-black/40 to-black/70"
        />

        <div className="relative z-10 px-10 py-12">
          <div className="max-w-md">
            <h1 className="font-heading text-3xl font-extrabold leading-tight text-white">
              Welcome back to{' '}
              <span className="text-red-500">JihYou</span>.
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-gray-200">
              Sign in to order your favorite dishes, skip the line, and manage
              your shop — all in one place.
            </p>
          </div>
        </div>

        <div className="relative z-10 px-10 pb-12">
          <p className="text-xs text-gray-300">
            Developed by <span className="font-semibold text-white">Jihyo Patlunag</span>
          </p>
        </div>
      </div>

      {/* Right: form */}
      <div className="flex items-center justify-center px-4 py-12 sm:px-6">
        <div className="w-full max-w-md">
          <div className="text-center">
            <Link
              to="/"
              aria-label="JihYou home"
              className="font-heading text-2xl font-extrabold tracking-tight transition-opacity hover:opacity-80 sm:text-3xl"
            >
              <span className="text-black">Jih</span>
              <span className="text-red-600">You</span>
            </Link>
            <h2 className="mt-6 font-heading text-2xl font-bold text-gray-900 sm:text-3xl">
              Sign in
            </h2>
            <p className="mt-2 text-sm text-gray-600">
              Enter your credentials to access your account.
            </p>
          </div>

          <form onSubmit={onSubmit} className="mt-8 space-y-4" noValidate>
            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="mb-1.5 block text-sm font-medium text-gray-700"
              >
                Email
              </label>
              <div className="relative">
                <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
                  <Mail className="h-4 w-4" />
                </span>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={onChange}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-gray-300 bg-white py-2.5 pl-10 pr-3 text-sm text-gray-900 placeholder:text-gray-400 focus:border-red-600 focus:outline-none focus:ring-2 focus:ring-red-600/20"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label
                  htmlFor="password"
                  className="block text-sm font-medium text-gray-700"
                >
                  Password
                </label>
                <Link
                  to="/forgot-password"
                  className="text-xs font-semibold text-red-600 hover:underline"
                >
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
                  <Lock className="h-4 w-4" />
                </span>
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={form.password}
                  onChange={onChange}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-gray-300 bg-white py-2.5 pl-10 pr-10 text-sm text-gray-900 placeholder:text-gray-400 focus:border-red-600 focus:outline-none focus:ring-2 focus:ring-red-600/20"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            {error && (
              <p className="text-sm font-medium text-red-600">{error}</p>
            )}

            <Button
              type="submit"
              variant="primary"
              size="lg"
              disabled={loading}
              iconLeft={
                loading ? <Loader2 className="h-4 w-4 animate-spin" /> : null
              }
              className="w-full"
            >
              {loading ? 'Signing in…' : 'Sign in'}
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-gray-600">
            Don&apos;t have an account?{' '}
            <Link
              to="/register"
              className="font-semibold text-red-600 hover:underline"
            >
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}

export default SignIn