// pages/Home.jsx

import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Store,
  MonitorSmartphone,
  ShoppingBag,
  ShieldCheck,
  Zap,
  LayoutGrid,
  Wallet,
  MapPin,
  Loader2,
  TrendingUp,
  Navigation,
} from 'lucide-react'
import Button from '../components/Button.jsx'
import FoodCard from '../components/FoodCard.jsx'
import heroImg from '../assets/images/heroImg.png'
import { featuredFoods, popularFoods } from '../data/data.js'

const services = [
  {
    icon: ShoppingBag,
    title: 'Order from your favorite shops',
    description:
      'Browse menus, highlight dishes, and place orders in seconds — no app download, no waiting in line.',
  },
  {
    icon: Store,
    title: 'Create your own shop',
    description:
      'Every user can run one shop. Highlight your best food, manage your menu, and start receiving orders.',
  },
  {
    icon: MonitorSmartphone,
    title: 'Kiosk-style self ordering',
    description:
      'Turn any screen into a self-service kiosk. Customers tap, order, and pay — perfect for busy counters.',
  },
]

const reasons = [
  {
    icon: Zap,
    title: 'Fast by design',
    description: 'A snappy kiosk-first flow that gets customers from craving to checkout in seconds.',
  },
  {
    icon: LayoutGrid,
    title: 'Highlight your best',
    description: 'Feature signature dishes on your shop so customers instantly see what to order.',
  },
  {
    icon: Wallet,
    title: 'No hidden fees',
    description: 'Simple, transparent ordering for customers and shops alike — keep more of every order.',
  },
  {
    icon: ShieldCheck,
    title: 'One shop per user',
    description: 'Own a single, verified shop and build your reputation with every order you fulfill.',
  },
]

/* ------------------------------ Section title ------------------------------ */

function SectionTitle({ icon: Icon, title, description }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <h2 className="flex items-center justify-center gap-2.5 font-heading text-2xl font-bold tracking-tight text-gray-900 sm:text-4xl">
        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-red-600 text-white shadow-sm shadow-red-600/25 sm:h-11 sm:w-11">
          <Icon className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={2.25} />
        </span>
        <span className="text-left">{title}</span>
      </h2>
      {description && (
        <p className="mt-3 text-gray-600 sm:mt-4">{description}</p>
      )}
    </div>
  )
}

/* ----------------------------------- Home ---------------------------------- */

function Home() {
  const [locationStatus, setLocationStatus] = useState('idle') // 'idle' | 'loading' | 'granted' | 'denied'
  const [locationError, setLocationError] = useState('')

  const handleEnableLocation = () => {
    if (!navigator.geolocation) {
      setLocationStatus('denied')
      setLocationError('Geolocation is not supported by your browser.')
      return
    }

    setLocationStatus('loading')
    setLocationError('')

    navigator.geolocation.getCurrentPosition(
      () => {
        // In a real app you'd use position.coords.latitude/longitude
        // to fetch nearby shops. Here we just unlock the cards.
        setLocationStatus('granted')
      },
      (error) => {
        setLocationStatus('denied')
        switch (error.code) {
          case error.PERMISSION_DENIED:
            setLocationError('Location access was denied. Please allow it in your browser settings.')
            break
          case error.POSITION_UNAVAILABLE:
            setLocationError('Location information is unavailable.')
            break
          case error.TIMEOUT:
            setLocationError('Location request timed out. Please try again.')
            break
          default:
            setLocationError('Unable to get your location. Please try again.')
        }
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
    )
  }

  return (
    <div className="bg-white font-sans">
      {/* Hero */}
      <section className="relative isolate -mt-16 flex min-h-[100dvh] w-full items-center overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 h-full w-full [background:radial-gradient(125%_125%_at_50%_10%,#000_40%,#dc2626_100%)]"
        />

        <div className="relative mx-auto flex w-full max-w-6xl flex-col items-center gap-10 px-4 sm:px-6 lg:flex-row lg:items-center lg:gap-12 lg:text-left">
          {/* Left: text */}
          <div className="flex w-full flex-col items-center text-center lg:w-1/2 lg:items-start lg:text-left">
            <h1 className="max-w-3xl font-heading text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-5xl">
              Great food is{' '}
              <span className="text-red-600">closer than you think.</span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-gray-200 sm:mt-6 sm:text-lg">
              Discover delicious dishes from shops right in your neighborhood, order in
              seconds, and skip the line every single time.
            </p>

            <div className="mt-8 flex w-full flex-col items-center gap-3 sm:mt-10 sm:w-auto sm:flex-row lg:justify-start">
              <Link to="/register" tabIndex={-1} className="w-full sm:w-auto">
                <Button
                  variant="primary"
                  size="lg"
                  iconLeft={<ArrowRight className="h-4 w-4" />}
                  className="w-full sm:w-auto"
                >
                  Get started
                </Button>
              </Link>
              <Link to="/signin" tabIndex={-1} className="w-full sm:w-auto">
                <Button
                  variant="ghost"
                  size="lg"
                  className="w-full sm:w-auto !text-white hover:!bg-white/10"
                >
                  Sign in
                </Button>
              </Link>
            </div>
          </div>

          {/* Right: hero image — hidden on mobile, visible on lg+ */}
          <div className="hidden w-full items-center justify-center lg:flex lg:w-1/2 lg:justify-end">
            <img
              src={heroImg}
              alt="JihYou kiosk-style ordering preview"
              className="h-auto w-full max-w-md rounded-2xl object-contain sm:max-w-lg lg:max-w-xl"
              loading="eager"
            />
          </div>
        </div>
      </section>

      {/* Popular (first) — no km badge */}
      <section className="border-y border-gray-200 bg-gray-50">
        <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
          <SectionTitle
            icon={TrendingUp}
            title="Popular right now"
            description="The dishes everyone nearby is craving today."
          />

          <div className="mt-10 grid gap-5 sm:mt-14 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
            {popularFoods.map((item) => (
              <FoodCard key={item.id} item={item} showDistance={false} />
            ))}
          </div>
        </div>
      </section>

      {/* Featured foods — nearest to you (GPS-gated) */}
      <section className="relative mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <SectionTitle
          icon={Navigation}
          title="Food near you"
          description={
            locationStatus === 'granted'
              ? 'Showing shops and dishes closest to your current location.'
              : 'Turn on your location to discover shops and dishes closest to you.'
          }
        />

        {/* Location gate */}
        {locationStatus !== 'granted' ? (
          <div className="mx-auto mt-10 max-w-md sm:mt-14">
            <div className="rounded-2xl border border-gray-200 bg-white p-6 text-center shadow-sm sm:p-8">
              <span className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-red-600 text-white shadow-sm">
                <MapPin className="h-5 w-5" />
              </span>
              <h3 className="font-heading text-lg font-bold text-gray-900 sm:text-xl">
                Enable your location
              </h3>
              <p className="mt-2 text-sm text-gray-600">
                Allow location access so we can show you the food closest to where you are
                right now.
              </p>

              {locationError && (
                <p className="mt-3 text-sm font-medium text-red-600">{locationError}</p>
              )}

              <Button
                variant="primary"
                size="md"
                onClick={handleEnableLocation}
                disabled={locationStatus === 'loading'}
                iconLeft={
                  locationStatus === 'loading' ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <MapPin className="h-4 w-4" />
                  )
                }
                className="mt-5 w-full sm:w-auto"
              >
                {locationStatus === 'loading' ? 'Locating…' : 'Use my location'}
              </Button>

              <p className="mt-4 text-xs text-gray-500">
                You can still{' '}
                <Link to="/register" className="font-semibold text-red-600 hover:underline">
                  sign up
                </Link>{' '}
                to browse all shops.
              </p>
            </div>
          </div>
        ) : (
          <div className="mt-10 grid gap-5 sm:mt-14 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
            {featuredFoods.map((item) => (
              <FoodCard key={item.id} item={item} showDistance />
            ))}
          </div>
        )}
      </section>

      {/* Services */}
      <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <SectionTitle
          icon={ShoppingBag}
          title="Order and sell with ease"
          description="One platform for customers, shop owners, and kiosk screens."
        />

        <div className="mt-10 grid gap-5 sm:mt-14 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {services.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="group rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:border-red-600/30 hover:shadow-md sm:p-7"
            >
              <span className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-red-600 transition-colors group-hover:bg-red-600 group-hover:text-white">
                <Icon className="h-5 w-5" strokeWidth={2.25} />
              </span>
              <h3 className="font-heading text-lg font-bold text-gray-900">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">{description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Why choose us */}
      <section className="border-y border-gray-200 bg-white">
        <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-2 lg:items-center lg:gap-12">
          <div className="text-center lg:text-left">
            <h2 className="font-heading text-2xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Built for fast counters and hungry customers
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-gray-600 lg:mx-0">
              JihYou combines a kiosk-style ordering experience with a simple shop dashboard, so
              lines move faster and your best food gets the spotlight.
            </p>
            <div className="mt-8">
              <Link to="/register" tabIndex={-1}>
                <Button
                  variant="primary"
                  size="lg"
                  iconLeft={<ArrowRight className="h-4 w-4" />}
                  className="w-full sm:w-auto"
                >
                  Create your shop
                </Button>
              </Link>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {reasons.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="rounded-2xl border border-gray-200 bg-gray-50 p-5"
              >
                <span className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-red-600 text-white shadow-sm shadow-red-600/25">
                  <Icon className="h-4 w-4" strokeWidth={2.25} />
                </span>
                <h3 className="font-heading text-sm font-bold text-gray-900">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-gray-600">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home