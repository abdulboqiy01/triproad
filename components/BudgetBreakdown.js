import { formatCurrency } from "@/utils/currencies";

export default function BudgetBreakdown({ budget, currency, totalCost, hotels, restaurants, transportCost, attractionsCost }) {
  const hotelCost = hotels?.reduce((sum, h) => sum + (h.totalCost || 0), 0) || 0;
  const restaurantCost = restaurants?.reduce((sum, r) => sum + (r.totalCost || 0), 0) || 0;
  const remaining = budget - totalCost;

  const items = [
    { label: "Общий бюджет", value: budget, color: "text-blue-600 dark:text-blue-400" },
    { label: "Проживание", value: hotelCost, color: "text-purple-600 dark:text-purple-400" },
    { label: "Питание", value: restaurantCost, color: "text-orange-600 dark:text-orange-400" },
    { label: "Транспорт", value: transportCost, color: "text-cyan-600 dark:text-cyan-400" },
    { label: "Достопримечательности", value: attractionsCost, color: "text-green-600 dark:text-green-400" },
    { label: "Итого расходов", value: totalCost, color: "text-red-600 dark:text-red-400" },
    { label: "Остаток бюджета", value: remaining, color: remaining >= 0 ? "text-emerald-600 dark:text-emerald-400" : "text-red-600 dark:text-red-400" },
  ];

  const progress = budget > 0 ? Math.min((totalCost / budget) * 100, 100) : 0;

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800">
      <h2 className="mb-4 text-xl font-bold text-gray-900 dark:text-white">💰 Бюджет путешествия</h2>

      {/* Прогресс-бар */}
      <div className="mb-6">
        <div className="mb-2 flex items-center justify-between text-sm">
          <span className="text-gray-600 dark:text-gray-400">Использование бюджета</span>
          <span className="font-semibold text-gray-900 dark:text-white">{progress.toFixed(1)}%</span>
        </div>
        <div className="h-3 w-full overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
          <div
            className={`h-full rounded-full transition-all duration-1000 ${progress > 90 ? "bg-red-500" : progress > 70 ? "bg-yellow-500" : "bg-gradient-to-r from-blue-500 to-indigo-500"
              }`}
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>

      {/* Детализация */}
      <div className="space-y-3">
        {items.map((item) => (
          <div key={item.label} className="flex items-center justify-between py-2">
            <span className="text-sm text-gray-600 dark:text-gray-400">{item.label}</span>
            <span className={`font-semibold ${item.color}`}>
              {formatCurrency(item.value, currency)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
