import { useState } from "react";
import { formatCurrency } from "@/utils/currencies";

const PERIODS = [
  { key: "morning", label: "Утро", icon: "🌅", time: "08:00 - 12:00" },
  { key: "afternoon", label: "День", icon: "☀️", time: "12:00 - 17:00" },
  { key: "evening", label: "Вечер", icon: "🌙", time: "17:00 - 22:00" },
];

export default function DayItinerary({ day, currency, dayIndex }) {
  const [expandedPeriod, setExpandedPeriod] = useState("morning");

  const totalCost = (items) =>
    items.reduce((sum, item) => sum + (item.cost || 0), 0);

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all dark:border-gray-700 dark:bg-gray-800">
      {/* Заголовок дня */}
      <div className="mb-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 text-sm font-bold text-white">
            {dayIndex + 1}
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">
              День {dayIndex + 1}
            </h3>
            {day.date && (
              <p className="text-sm text-gray-500 dark:text-gray-400">{day.date}</p>
            )}
          </div>
        </div>
        <div className="text-right">
          {day.dailyCost !== undefined && (
            <p className="text-sm font-semibold text-gray-700 dark:text-gray-300">
              Расходы: {formatCurrency(day.dailyCost, currency)}
            </p>
          )}
          {day.remainingBudget !== undefined && (
            <p className={`text-sm font-bold ${day.remainingBudget >= 0 ? "text-emerald-600 dark:text-emerald-400" : "text-red-600 dark:text-red-400"}`}>
              Остаток: {formatCurrency(day.remainingBudget, currency)}
            </p>
          )}
        </div>
      </div>

      {/* Периоды дня */}
      <div className="space-y-3">
        {PERIODS.map(({ key, label, icon, time }) => {
          const items = day[key] || [];
          const isExpanded = expandedPeriod === key;

          return (
            <div
              key={key}
              className="overflow-hidden rounded-xl border border-gray-100 dark:border-gray-700"
            >
              <button
                onClick={() => setExpandedPeriod(isExpanded ? null : key)}
                className={`flex w-full items-center justify-between px-4 py-3 text-left transition ${
                  isExpanded
                    ? "bg-blue-50 dark:bg-blue-900/20"
                    : "bg-gray-50 hover:bg-gray-100 dark:bg-gray-800/50 dark:hover:bg-gray-700/50"
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className="text-lg">{icon}</span>
                  <div>
                    <span className="font-semibold text-gray-800 dark:text-gray-200">{label}</span>
                    <span className="ml-2 text-xs text-gray-500 dark:text-gray-400">{time}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {items.length > 0 && (
                    <span className="rounded-full bg-blue-100 px-2 py-0.5 text-xs font-medium text-blue-700 dark:bg-blue-900/30 dark:text-blue-300">
                      {items.length} мест
                    </span>
                  )}
                  <svg
                    className={`h-4 w-4 text-gray-500 transition-transform ${isExpanded ? "rotate-180" : ""}`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </button>

              {isExpanded && (
                <div className="border-t border-gray-100 p-4 dark:border-gray-700">
                  {items.length === 0 ? (
                    <p className="py-2 text-sm text-gray-400 dark:text-gray-500">
                      Нет запланированных мест
                    </p>
                  ) : (
                    <div className="space-y-3">
                      {items.map((item, i) => (
                        <div
                          key={i}
                          className="flex gap-3 rounded-lg bg-white p-3 shadow-sm dark:bg-gray-900"
                        >
                          <div className="flex-shrink-0">
                            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100 text-sm dark:bg-blue-900/30">
                              {i + 1}
                            </div>
                          </div>
                          <div className="flex-1">
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <h4 className="font-semibold text-gray-900 dark:text-white">
                                  {item.name}
                                </h4>
                                {item.time && (
                                  <p className="text-xs text-gray-500 dark:text-gray-400">
                                    🕐 {item.time}
                                  </p>
                                )}
                                {item.description && (
                                  <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                                    {item.description}
                                  </p>
                                )}
                                {item.address && (
                                  <p className="mt-1 text-xs text-gray-400 dark:text-gray-500">
                                    📍 {item.address}
                                  </p>
                                )}
                              </div>
                              {item.cost > 0 && (
                                <span className="flex-shrink-0 rounded-full bg-emerald-100 px-2 py-1 text-xs font-bold text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400">
                                  {formatCurrency(item.cost, currency)}
                                </span>
                              )}
                            </div>
                            {item.distance && (
                              <p className="mt-2 text-xs text-gray-400 dark:text-gray-500">
                                📏 {item.distance} · 🕐 ~{item.duration || "N/A"} в пути
                              </p>
                            )}
                          </div>
                        </div>
                      ))}

                      {/* Итого за период */}
                      {totalCost(items) > 0 && (
                        <div className="flex justify-end border-t border-gray-100 pt-2 dark:border-gray-700">
                          <span className="text-sm font-semibold text-blue-600 dark:text-blue-400">
                            Итого: {formatCurrency(totalCost(items), currency)}
                          </span>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
