import { formatCurrency } from "@/utils/currencies";

export default function HotelList({ hotels, currency, days }) {
  if (!hotels || hotels.length === 0) return null;

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800">
      <h2 className="mb-4 text-xl font-bold text-gray-900 dark:text-white">🏨 Рекомендуемые отели</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {hotels.map((hotel, i) => (
          <div
            key={i}
            className="group rounded-xl border border-gray-200 bg-gray-50 p-5 transition-all hover:border-blue-300 hover:shadow-md dark:border-gray-700 dark:bg-gray-800/50 dark:hover:border-blue-500"
          >
            <div className="mb-2 flex items-start justify-between">
              <h3 className="font-semibold text-gray-900 dark:text-white">{hotel.name}</h3>
              {hotel.rating && (
                <span className="rounded-full bg-yellow-100 px-2 py-0.5 text-xs font-medium text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400">
                  ⭐ {hotel.rating}
                </span>
              )}
            </div>
            {hotel.address && (
              <p className="mb-2 text-sm text-gray-500 dark:text-gray-400">📍 {hotel.address}</p>
            )}
            {hotel.description && (
              <p className="mb-3 text-sm text-gray-600 dark:text-gray-400">{hotel.description}</p>
            )}
            <div className="flex items-center justify-between border-t border-gray-200 pt-3 dark:border-gray-700">
              <span className="text-sm text-gray-500 dark:text-gray-400">
                {formatCurrency(hotel.price, currency)}/ночь
              </span>
              <span className="text-sm font-bold text-blue-600 dark:text-blue-400">
                {formatCurrency(hotel.price * days, currency)} за {days} дн.
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
