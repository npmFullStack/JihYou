// components/FoodCard.jsx

import { MapPin, Star } from 'lucide-react'

function FoodCard({ item, showDistance = true }) {
  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all hover:-translate-y-0.5 hover:border-red-600/30 hover:shadow-md">
      {/* Food image */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-gray-100">
        <img
          src={item.foodImage}
          alt={item.foodName}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />
        {/* Distance badge — optional */}
        {showDistance && (
          <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-xs font-semibold text-gray-800 shadow-sm backdrop-blur">
            <MapPin className="h-3 w-3 text-red-600" />
            {item.distanceKm} km
          </span>
        )}
        {/* Price badge */}
        <span className="absolute right-3 top-3 rounded-full bg-red-600 px-2.5 py-1 text-xs font-bold text-white shadow-sm">
          ₱{item.price}
        </span>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-start justify-between gap-2">
          {/* Food name — truncate if too long */}
          <h3 className="min-w-0 truncate text-base font-semibold text-gray-900">
            {item.foodName}
          </h3>
          <span className="inline-flex shrink-0 items-center gap-0.5 text-xs font-semibold text-amber-500">
            <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
            4.8
          </span>
        </div>

        <div className="mt-3 flex items-center gap-2.5 border-t border-gray-100 pt-3">
          {/* Shop avatar — circular with red ring */}
          <img
            src={item.shopImage}
            alt={item.shopName}
            className="h-9 w-9 shrink-0 rounded-full object-cover ring-2 ring-red-600"
            loading="lazy"
          />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-gray-800">
              {item.shopName}
            </p>
            <p className="truncate text-xs text-gray-500">{item.shopAddress}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default FoodCard