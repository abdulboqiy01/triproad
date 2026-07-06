import { formatCurrency } from "@/utils/currencies";

export default function RestaurantList({ restaurants, currency }) {
  if (!restaurants || restaurants.length === 0) return null;

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800">
      <h2 className="mb-4 text-xl font-bold text-gray-900 dark:text-white">🍽️ Рекомендуемые рестораны</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {restaurants.map((restaurant, i) => (
          <div
            key={i}
            className="group rounded-xl border border-gray-200 bg-gray-50 p-5 transition-all hover:border-blue-300 hover:shadow-md dark:border-gray-700 dark:bg-gray-800/50 dark:hover:border-blue-500"
          >
            <div className="mb-2 flex items-start justify-between">
              <h3 className="font-semibold text-gray-900 dark:text-white">{restaurant.name}</h3>
              {restaurant.rating && (
                <span className="rounded-full bg-yellow-100 px-2 py-0.5 text-xs font-medium text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400">
                  ⭐ {restaurant.rating}
                </span>
              )}
            </div>
            {restaurant.address && (
              <p className="mb-1 text-sm text-gray-500 dark:text-gray-400">📍 {restaurant.address}</p>
            )}
            {restaurant.cuisine && (
              <p className="mb-1 text-sm text-gray-500 dark:text-gray-400">
                🍴 {restaurant.cuisine}
              </p>
            )}
            {restaurant.description && (
              <p className="mb-3 text-sm text-gray-600 dark:text-gray-400">{restaurant.description}</p>
            )}
            <div className="flex items-center justify-between border-t border-gray-200 pt-3 dark:border-gray-700">
              {restaurant.priceRange && (
                <span className="text-sm text-gray-500 dark:text-gray-400">
                  💵 {restaurant.priceRange}
                </span>
              )}
              {restaurant.avgMealCost && (
                <span className="text-sm font-bold text-blue-600 dark:text-blue-400">
                  {formatCurrency(restaurant.avgMealCost, currency)} / чел.
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
