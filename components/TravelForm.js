import { useState } from "react";

const TRANSPORT_OPTIONS = [
  { value: "plane", label: "Самолет", icon: "✈️", desc: "Быстро" },
  { value: "train", label: "Поезд", icon: "🚆", desc: "Комфортно" },
  { value: "car", label: "Автомобиль", icon: "🚗", desc: "Свободно" },
];

const HOTEL_OPTIONS = [
  { value: "economy", label: "Эконом", icon: "🏨", desc: "$15-40" },
  { value: "mid-range", label: "Средний", icon: "🏩", desc: "$40-100" },
  { value: "luxury", label: "Дорогой", icon: "🌟", desc: "$100+" },
];

const RESTAURANT_OPTIONS = [
  { value: "national", label: "Национальная", icon: "🍲", desc: "Традиции" },
  { value: "national-european", label: "Национальная + Европ.", icon: "🍽️", desc: "Разнообразие" },
  { value: "european", label: "Европейская", icon: "🥖", desc: "Классика" },
];

const CURRENCIES = [
  { value: "USD", label: "USD ($)", flag: "🇺🇸" },
  { value: "UZS", label: "UZS (сўм)", flag: "🇺🇿" },
  { value: "RUB", label: "RUB (₽)", flag: "🇷🇺" },
];

export default function TravelForm({ onSubmit, loading }) {
  const [form, setForm] = useState({
    city: "",
    hotelCategory: "mid-range",
    budget: "",
    currency: "USD",
    restaurantPreference: "national-european",
    days: "3",
    travelers: "2",
    startDate: "",
    transport: "plane",
  });

  const [errors, setErrors] = useState({});
  const [focusedField, setFocusedField] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!form.city.trim()) newErrors.city = "Укажите город назначения";
    if (!form.budget || parseFloat(form.budget) <= 0) newErrors.budget = "Укажите корректный бюджет";
    if (!form.days || parseInt(form.days) < 1) newErrors.days = "Укажите количество дней";
    if (!form.travelers || parseInt(form.travelers) < 1) newErrors.travelers = "Укажите количество путешественников";
    if (!form.startDate) newErrors.startDate = "Укажите дату начала";
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    onSubmit(form);
  };

  const inputClass = (field) =>
    `w-full rounded-xl border-2 px-4 py-3 text-sm transition-all duration-300 focus:outline-none focus:ring-4 ${errors[field]
      ? "border-red-400 bg-red-50/50 focus:border-red-500 focus:ring-red-500/20 dark:border-red-500 dark:bg-red-900/20"
      : focusedField === field
        ? "border-blue-500 bg-white shadow-lg shadow-blue-500/10 dark:border-blue-400 dark:bg-gray-800"
        : "border-gray-200 bg-white/50 hover:border-gray-300 focus:border-blue-500 focus:ring-blue-500/20 dark:border-gray-700 dark:bg-gray-800/50 dark:hover:border-gray-600"
    }`;

  return (
    <form onSubmit={handleSubmit} className="space-y-7">
      {/* Город назначения */}
      <div className="group">
        <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-700 dark:text-gray-300">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-100 text-lg dark:bg-blue-900/30">🏙️</span>
          Город назначения
        </label>
        <input
          type="text"
          name="city"
          value={form.city}
          onChange={handleChange}
          onFocus={() => setFocusedField("city")}
          onBlur={() => setFocusedField(null)}
          placeholder="Например: Ташкент, Стамбул, Алматы..."
          className={inputClass("city")}
          required
        />
        {errors.city && (
          <p className="mt-2 flex items-center gap-2 text-sm text-red-600 dark:text-red-400">
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {errors.city}
          </p>
        )}
      </div>

      {/* Транспорт */}
      <div>
        <label className="mb-3 flex items-center gap-2 text-sm font-semibold text-gray-700 dark:text-gray-300">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-purple-100 text-lg dark:bg-purple-900/30">🚀</span>
          Вид транспорта
        </label>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {TRANSPORT_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => setForm((p) => ({ ...p, transport: opt.value }))}
              className={`group relative overflow-hidden rounded-xl border-2 p-4 text-left transition-all duration-300 ${form.transport === opt.value
                  ? "border-blue-500 bg-gradient-to-br from-blue-50 to-blue-100 shadow-lg shadow-blue-500/20 dark:border-blue-400 dark:from-blue-900/30 dark:to-blue-800/20"
                  : "border-gray-200 bg-white/50 hover:border-gray-300 hover:shadow-md dark:border-gray-700 dark:bg-gray-800/50 dark:hover:border-gray-600"
                }`}
            >
              <div className="text-2xl">{opt.icon}</div>
              <div className="mt-2 font-semibold text-gray-900 dark:text-white">{opt.label}</div>
              <div className="text-xs text-gray-500 dark:text-gray-400">{opt.desc}</div>
              {form.transport === opt.value && (
                <div className="absolute right-2 top-2 h-2 w-2 rounded-full bg-blue-500 animate-pulse"></div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Категория отеля */}
      <div>
        <label className="mb-3 flex items-center gap-2 text-sm font-semibold text-gray-700 dark:text-gray-300">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-pink-100 text-lg dark:bg-pink-900/30">🏨</span>
          Категория отеля
        </label>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {HOTEL_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => setForm((p) => ({ ...p, hotelCategory: opt.value }))}
              className={`group relative overflow-hidden rounded-xl border-2 p-4 text-left transition-all duration-300 ${form.hotelCategory === opt.value
                  ? "border-pink-500 bg-gradient-to-br from-pink-50 to-pink-100 shadow-lg shadow-pink-500/20 dark:border-pink-400 dark:from-pink-900/30 dark:to-pink-800/20"
                  : "border-gray-200 bg-white/50 hover:border-gray-300 hover:shadow-md dark:border-gray-700 dark:bg-gray-800/50 dark:hover:border-gray-600"
                }`}
            >
              <div className="text-2xl">{opt.icon}</div>
              <div className="mt-2 font-semibold text-gray-900 dark:text-white">{opt.label}</div>
              <div className="text-xs text-gray-500 dark:text-gray-400">{opt.desc}</div>
              {form.hotelCategory === opt.value && (
                <div className="absolute right-2 top-2 h-2 w-2 rounded-full bg-pink-500 animate-pulse"></div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Бюджет и валюта */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-700 dark:text-gray-300">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-green-100 text-lg dark:bg-green-900/30">💰</span>
            Общий бюджет
          </label>
          <input
            type="number"
            name="budget"
            value={form.budget}
            onChange={handleChange}
            onFocus={() => setFocusedField("budget")}
            onBlur={() => setFocusedField(null)}
            placeholder="1000"
            min="1"
            className={inputClass("budget")}
            required
          />
          {errors.budget && (
            <p className="mt-2 text-sm text-red-600 dark:text-red-400">{errors.budget}</p>
          )}
        </div>
        <div>
          <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-700 dark:text-gray-300">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-yellow-100 text-lg dark:bg-yellow-900/30">💱</span>
            Валюта
          </label>
          <select
            name="currency"
            value={form.currency}
            onChange={handleChange}
            className={inputClass("currency")}
          >
            {CURRENCIES.map((c) => (
              <option key={c.value} value={c.value}>
                {c.flag} {c.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Предпочтения по ресторанам */}
      <div>
        <label className="mb-3 flex items-center gap-2 text-sm font-semibold text-gray-700 dark:text-gray-300">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-100 text-lg dark:bg-orange-900/30">🍽️</span>
          Предпочтения по ресторанам
        </label>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {RESTAURANT_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => setForm((p) => ({ ...p, restaurantPreference: opt.value }))}
              className={`group relative overflow-hidden rounded-xl border-2 p-4 text-left transition-all duration-300 ${form.restaurantPreference === opt.value
                  ? "border-orange-500 bg-gradient-to-br from-orange-50 to-orange-100 shadow-lg shadow-orange-500/20 dark:border-orange-400 dark:from-orange-900/30 dark:to-orange-800/20"
                  : "border-gray-200 bg-white/50 hover:border-gray-300 hover:shadow-md dark:border-gray-700 dark:bg-gray-800/50 dark:hover:border-gray-600"
                }`}
            >
              <div className="text-2xl">{opt.icon}</div>
              <div className="mt-2 font-semibold text-gray-900 dark:text-white text-sm">{opt.label}</div>
              <div className="text-xs text-gray-500 dark:text-gray-400">{opt.desc}</div>
              {form.restaurantPreference === opt.value && (
                <div className="absolute right-2 top-2 h-2 w-2 rounded-full bg-orange-500 animate-pulse"></div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Количество дней и путешественников */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-700 dark:text-gray-300">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-100 text-lg dark:bg-indigo-900/30">📅</span>
            Количество дней
          </label>
          <input
            type="number"
            name="days"
            value={form.days}
            onChange={handleChange}
            onFocus={() => setFocusedField("days")}
            onBlur={() => setFocusedField(null)}
            min="1"
            max="30"
            className={inputClass("days")}
            required
          />
          {errors.days && (
            <p className="mt-2 text-sm text-red-600 dark:text-red-400">{errors.days}</p>
          )}
        </div>
        <div>
          <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-700 dark:text-gray-300">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-100 text-lg dark:bg-cyan-900/30">👥</span>
            Количество путешественников
          </label>
          <input
            type="number"
            name="travelers"
            value={form.travelers}
            onChange={handleChange}
            onFocus={() => setFocusedField("travelers")}
            onBlur={() => setFocusedField(null)}
            min="1"
            max="20"
            className={inputClass("travelers")}
            required
          />
          {errors.travelers && (
            <p className="mt-2 text-sm text-red-600 dark:text-red-400">{errors.travelers}</p>
          )}
        </div>
      </div>

      {/* Дата начала */}
      <div>
        <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-700 dark:text-gray-300">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-rose-100 text-lg dark:bg-rose-900/30">📆</span>
          Дата начала путешествия
        </label>
        <input
          type="date"
          name="startDate"
          value={form.startDate}
          onChange={handleChange}
          onFocus={() => setFocusedField("startDate")}
          onBlur={() => setFocusedField(null)}
          min={new Date().toISOString().split("T")[0]}
          className={inputClass("startDate")}
          required
        />
        {errors.startDate && (
          <p className="mt-2 text-sm text-red-600 dark:text-red-400">{errors.startDate}</p>
        )}
      </div>

      {/* Кнопка отправки */}
      <button
        type="submit"
        disabled={loading}
        className="group relative w-full overflow-hidden rounded-xl bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 px-6 py-4 text-lg font-bold text-white shadow-xl shadow-blue-500/30 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/40 hover:scale-[1.02] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
      >
        <span className="relative z-10 flex items-center justify-center gap-3">
          {loading ? (
            <>
              <svg className="h-6 w-6 animate-spin" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              Генерация маршрута...
            </>
          ) : (
            <>
              🗺️ Создать маршрут
              <svg
                className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </>
          )}
        </span>
        <div className="absolute inset-0 -z-0 bg-gradient-to-r from-blue-700 via-purple-700 to-pink-700 opacity-0 transition-opacity duration-300 group-hover:opacity-100"></div>
      </button>
    </form>
  );
}
