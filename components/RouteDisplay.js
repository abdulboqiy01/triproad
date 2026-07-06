import { useState } from "react";
import DayItinerary from "@/components/DayItinerary";
import HotelList from "@/components/HotelList";
import RestaurantList from "@/components/RestaurantList";
import MapView from "@/components/MapView";
import BudgetBreakdown from "@/components/BudgetBreakdown";
import { exportToPDF } from "@/utils/pdf";
import { formatCurrency } from "@/utils/currencies";

export default function RouteDisplay({ routeData, formData }) {
  const [activeTab, setActiveTab] = useState("itinerary");

  const tabs = [
    { key: "itinerary", label: "📋 Маршрут по дням" },
    { key: "hotels", label: "🏨 Отели" },
    { key: "restaurants", label: "🍽️ Рестораны" },
    { key: "map", label: "🗺️ Карта" },
    { key: "budget", label: "💰 Бюджет" },
  ];

  const handleExportPDF = () => {
    exportToPDF(routeData);
  };

  const handleShare = () => {
    const url = `${window.location.origin}${window.location.pathname}?city=${encodeURIComponent(formData.city)}&days=${formData.days}&budget=${formData.budget}&currency=${formData.currency}`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(url);
      alert("Ссылка скопирована в буфер обмена!");
    } else {
      prompt("Скопируйте ссылку:", url);
    }
  };

  const transportLabels = {
    plane: "✈️ Самолет",
    train: "🚆 Поезд",
    car: "🚗 Автомобиль",
  };

  const hotelLabels = {
    economy: "Эконом",
    "mid-range": "Средний",
    luxury: "Дорогой",
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      {/* Верхняя панель */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            🗺️ {routeData.city || formData.city}
          </h1>
          <p className="mt-1 text-gray-500 dark:text-gray-400">
            {formData.startDate} · {formData.days} дн. · {formData.travelers} чел.
          </p>
          {routeData._source === "city-database" && (
            <div className="mt-2 flex items-center gap-2 rounded-lg bg-blue-50 px-3 py-1.5 text-sm text-blue-700 dark:bg-blue-900/20 dark:text-blue-300">
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Данные из базы TripRoad (Groq временно недоступен)
            </div>
          )}
        </div>
        <div className="flex gap-3">
          <button
            onClick={handleShare}
            className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
            </svg>
            Поделиться
          </button>
          <button
            onClick={handleExportPDF}
            className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-2.5 text-sm font-medium text-white shadow transition hover:from-blue-700 hover:to-indigo-700"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            PDF
          </button>
        </div>
      </div>

      {/* Карточки-информация */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-800">
          <p className="text-xs text-gray-500 dark:text-gray-400">Транспорт</p>
          <p className="mt-1 text-sm font-semibold text-gray-900 dark:text-white">
            {transportLabels[formData.transport] || formData.transport}
          </p>
        </div>
        <div className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-800">
          <p className="text-xs text-gray-500 dark:text-gray-400">Отель</p>
          <p className="mt-1 text-sm font-semibold text-gray-900 dark:text-white">
            {hotelLabels[formData.hotelCategory] || formData.hotelCategory}
          </p>
        </div>
        <div className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-800">
          <p className="text-xs text-gray-500 dark:text-gray-400">Бюджет</p>
          <p className="mt-1 text-sm font-semibold text-gray-900 dark:text-white">
            {formatCurrency(formData.budget, formData.currency)}
          </p>
        </div>
        <div className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-800">
          <p className="text-xs text-gray-500 dark:text-gray-400">Валюта</p>
          <p className="mt-1 text-sm font-semibold text-gray-900 dark:text-white">{formData.currency}</p>
        </div>
      </div>

      {/* Табы */}
      <div className="flex overflow-x-auto border-b border-gray-200 dark:border-gray-700">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`flex-shrink-0 border-b-2 px-4 py-3 text-sm font-medium transition ${activeTab === tab.key
              ? "border-blue-500 text-blue-600 dark:text-blue-400"
              : "border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
              }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Содержимое табов */}
      <div className="min-h-[300px]">
        {activeTab === "itinerary" && (
          <div className="space-y-6">
            {routeData.itinerary?.map((day, i) => (
              <DayItinerary
                key={i}
                day={day}
                currency={formData.currency}
                dayIndex={i}
              />
            ))}
          </div>
        )}

        {activeTab === "hotels" && (
          <HotelList
            hotels={routeData.hotels || []}
            currency={formData.currency}
            days={parseInt(formData.days)}
          />
        )}

        {activeTab === "restaurants" && (
          <RestaurantList
            restaurants={routeData.restaurants || []}
            currency={formData.currency}
          />
        )}

        {activeTab === "map" && (
          <div className="space-y-4">
            <MapView city={routeData.city} itinerary={routeData.itinerary || []} />
            {routeData.cityInfo && (
              <div className="rounded-xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-800">
                <h3 className="mb-2 font-semibold text-gray-900 dark:text-white">
                  📌 О городе
                </h3>
                <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                  {routeData.cityInfo}
                </p>
              </div>
            )}
          </div>
        )}

        {activeTab === "budget" && (
          <BudgetBreakdown
            budget={formData.budget}
            currency={formData.currency}
            totalCost={routeData.totalCost}
            hotels={routeData.hotels || []}
            restaurants={routeData.restaurants || []}
            transportCost={routeData.transportCost || 0}
            attractionsCost={routeData.attractionsCost || 0}
          />
        )}
      </div>
    </div>
  );
}
