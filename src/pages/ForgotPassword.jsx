// pages/ForgotPassword.jsx

import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Mail, KeyRound, ArrowLeft, Loader2, CheckCircle2 } from 'lucide-react'
import Button from '../components/Button.jsx'
import signinImg from '../assets/images/authImg.png'

function ForgotPassword() {
  const navigate = useNavigate()
  const [step, setStep] = useState('email') // 'email' | 'code' | 'done'
  const [email, setEmail] = useState('')
  const [code, setCode] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const sendCode = (e) => {
    e.preventDefault()
    setError('')

    if (!email) {
      setError('Please enter your email.')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address.')
      return
    }

    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setStep('code')
    }, 900)
  }

  const verifyCode = (e) => {
    e.preventDefault()
    setError('')

    if (!code) {
      setError('Please enter the code we sent you.')
      return
    }
    if (code.trim().length < 4) {
      setError('The code looks too short.')
      return
    }

    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setStep('done')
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
              Forgot your password?
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-gray-200">
              No worries — we&apos;ll help you get back into your{' '}
              <span className="font-semibold text-red-400">JihYou</span>{' '}
              account in a couple of steps.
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
              Reset password
            </h2>
            <p className="mt-2 text-sm text-gray-600">
              {step === 'email' &&
                'Enter your account email and we\u2019ll send you a code.'}
              {step === 'code' &&
                'We sent a code to your email. Enter it below to continue.'}
              {step === 'done' &&
                'Your code was verified. You can now go back and sign in.'}
            </p>
          </div>

          {/* Step: email */}
          {step === 'email' && (
            <form onSubmit={sendCode} className="mt-8 space-y-4" noValidate>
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
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-gray-300 bg-white py-2.5 pl-10 pr-3 text-sm text-gray-900 placeholder:text-gray-400 focus:border-red-600 focus:outline-none focus:ring-2 focus:ring-red-600/20"
                  />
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
                {loading ? 'Sending code…' : 'Send code'}
              </Button>
            </form>
          )}

          {/* Step: code */}
          {step === 'code' && (
            <form onSubmit={verifyCode} className="mt-8 space-y-4" noValidate>
              <div>
                <label
                  htmlFor="code"
                  className="mb-1.5 block text-sm font-medium text-gray-700"
                >
                  Verification code
                </label>
                <div className="relative">
                  <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
                    <KeyRound className="h-4 w-4" />
                  </span>
                  <input
                    id="code"
                    name="code"
                    type="text"
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    placeholder="Enter the code"
                    className="w-full rounded-xl border border-gray-300 bg-white py-2.5 pl-10 pr-3 text-sm tracking-widest text-gray-900 placeholder:tracking-normal placeholder:text-gray-400 focus:border-red-600 focus:outline-none focus:ring-2 focus:ring-red-600/20"
                  />
                </div>
                <p className="mt-2 text-xs text-gray-500">
                  Sent to <span className="font-medium text-gray-700">{email}</span>{' '}
                  —{' '}
                  <button
                    type="button"
                    onClick={() => setStep('email')}
                    className="font-semibold text-red-600 hover:underline"
                  >
                    change email
                  </button>
                </p>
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
                {loading ? 'Verifying…' : 'Verify code'}
              </Button>

              <button
                type="button"
                onClick={() => setStep('email')}
                className="flex w-full items-center justify-center gap-1.5 text-sm font-medium text-gray-600 hover:text-gray-900"
              >
                <ArrowLeft className="h-4 w-4" />
                Use a different email
              </button>
            </form>
          )}

          {/* Step: done */}
          {step === 'done' && (
            <div className="mt-8 space-y-4">
              <div className="rounded-2xl border border-green-200 bg-green-50 p-5 text-center">
                <CheckCircle2 className="mx-auto h-10 w-10 text-green-600" />
                <p className="mt-3 text-sm font-medium text-green-800">
                  Code verified successfully.
                </p>
              </div>
              <Button
                type="button"
                variant="primary"
                size="lg"
                onClick={() => navigate('/signin')}
                className="w-full"
              >
                Back to sign in
              </Button>
            </div>
          )}

          {step !== 'done' && (
            <p className="mt-6 text-center text-sm text-gray-600">
              Remembered it?{' '}
              <Link
                to="/signin"
                className="font-semibold text-red-600 hover:underline"
              >
                Sign in
              </Link>
            </p>
          )}
        </div>
      </div>
    </div>
  )
}

export default ForgotPassword