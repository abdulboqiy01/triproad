import { useState, useEffect } from "react";
import TravelForm from "@/components/TravelForm";
import RouteDisplay from "@/components/RouteDisplay";
import LoadingSkeleton from "@/components/LoadingSkeleton";
import SplashScreen from "@/components/SplashScreen";

export default function Home() {
  const [loading, setLoading] = useState(false);
  const [routeData, setRouteData] = useState(null);
  const [formData, setFormData] = useState(null);
  const [error, setError] = useState(null);
  const [hasSearched, setHasSearched] = useState(false);
  const [showSplash, setShowSplash] = useState(true);
  const [showContent, setShowContent] = useState(false);

  // Проверяем URL на параметры для шаринга
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const city = params.get("city");
    if (city) {
      setFormData({
        city,
        hotelCategory: "mid-range",
        budget: params.get("budget") || "1000",
        currency: params.get("currency") || "USD",
        restaurantPreference: "national-european",
        days: params.get("days") || "3",
        travelers: "2",
        startDate: new Date().toISOString().split("T")[0],
        transport: "plane",
      });
    }
  }, []);

  // Скрываем splash screen и показываем контент
  useEffect(() => {
    const splashTimer = setTimeout(() => setShowSplash(false), 2800);
    const contentTimer = setTimeout(() => setShowContent(true), 3000);
    return () => {
      clearTimeout(splashTimer);
      clearTimeout(contentTimer);
    };
  }, []);

  const handleSubmit = async (form) => {
    setLoading(true);
    setError(null);
    setHasSearched(true);
    setFormData(form);
    setRouteData(null);

    try {
      const response = await fetch("/api/generate-route", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Ошибка генерации маршрута");
      }

      setRouteData(data.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white dark:from-slate-950 dark:to-slate-900">
      {/* Splash Screen */}
      {showSplash && <SplashScreen />}

      {/* Main Content */}
      <div className={`transition-all duration-1000 ${showContent ? "opacity-100" : "opacity-0"}`}>
        {!hasSearched && (
          <>
            {/* Hero Section */}
            <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 pt-16">
              {/* Background effects */}
              <div className="pointer-events-none absolute inset-0">
                <div className="absolute left-1/4 top-1/4 h-96 w-96 rounded-full bg-blue-500/20 blur-3xl animate-pulse"></div>
                <div className="absolute right-1/4 bottom-1/4 h-96 w-96 rounded-full bg-purple-500/20 blur-3xl animate-pulse" style={{ animationDelay: "1s" }}></div>
              </div>

              <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
                <div className="text-center">
                  {/* Badge */}
                  <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-1.5 text-sm font-medium text-blue-300 backdrop-blur-sm">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-400 opacity-75"></span>
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-blue-500"></span>
                    </span>
                    Powered by Groq AI
                  </div>

                  {/* Title */}
                  <h1 className="mb-6 text-5xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-7xl">
                    <span className="block">Планируйте путешествия</span>
                    <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                      с умом
                    </span>
                  </h1>

                  {/* Subtitle */}
                  <p className="mx-auto mb-10 max-w-2xl text-lg text-slate-300 sm:text-xl">
                    TripRoad создаёт персонализированный маршрут с лучшими отелями,
                    ресторанами и достопримечательностями за секунды.
                  </p>

                  {/* Stats */}
                  <div className="mb-12 grid max-w-4xl grid-cols-2 gap-4 sm:grid-cols-4">
                    {[
                      { number: "10", label: "Городов", icon: "🌍" },
                      { number: "100+", label: "Мест", icon: "📍" },
                      { number: "AI", label: "Технология", icon: "🤖" },
                      { number: "0$", label: "Бесплатно", icon: "✨" },
                    ].map((stat, i) => (
                      <div
                        key={i}
                        className="group rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition-all hover:border-blue-500/50 hover:bg-blue-500/10"
                      >
                        <div className="mb-2 text-2xl">{stat.icon}</div>
                        <div className="text-3xl font-bold text-white">{stat.number}</div>
                        <div className="text-sm text-slate-400">{stat.label}</div>
                      </div>
                    ))}
                  </div>

                  {/* CTA Button */}
                  <a
                    href="#form"
                    className="group inline-flex items-center gap-3 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 px-8 py-4 text-lg font-semibold text-white shadow-2xl shadow-blue-500/30 transition-all hover:shadow-blue-500/50 hover:scale-105"
                  >
                    Начать планирование
                    <svg
                      className="h-5 w-5 transition-transform group-hover:translate-x-1"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </a>
                </div>
              </div>

              {/* Wave divider */}
              <div className="absolute bottom-0 left-0 right-0">
                <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-24 w-full">
                  <path d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" className="fill-slate-50 dark:fill-slate-950" />
                </svg>
              </div>
            </section>

            {/* Features Section */}
            <section id="features" className="py-20 bg-slate-50 dark:bg-slate-950">
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                  <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">
                    Почему TripRoad?
                  </h2>
                  <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                    Мы используем искусственный интеллект для создания идеального маршрута
                  </p>
                </div>

                <div className="grid gap-8 md:grid-cols-3">
                  {[
                    {
                      icon: "🤖",
                      title: "AI-технология",
                      desc: "Groq AI анализирует тысячи мест и создаёт оптимальный маршрут",
                      color: "from-blue-500 to-cyan-500",
                    },
                    {
                      icon: "⚡",
                      title: "Мгновенно",
                      desc: "Получите детальный план путешествия за считанные секунды",
                      color: "from-purple-500 to-pink-500",
                    },
                    {
                      icon: "🎯",
                      title: "Персонализация",
                      desc: "Учитываем ваш бюджет, предпочтения и интересы",
                      color: "from-orange-500 to-red-500",
                    },
                  ].map((feature, i) => (
                    <div
                      key={i}
                      className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition-all hover:shadow-xl hover:-translate-y-1 dark:border-slate-800 dark:bg-slate-900"
                    >
                      <div className={`mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${feature.color} text-2xl shadow-lg`}>
                        {feature.icon}
                      </div>
                      <h3 className="mb-3 text-xl font-bold text-slate-900 dark:text-white">
                        {feature.title}
                      </h3>
                      <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                        {feature.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Cities Section */}
            <section id="cities" className="py-20 bg-white dark:bg-slate-900">
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                  <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">
                    Доступные города
                  </h2>
                  <p className="text-lg text-slate-600 dark:text-slate-400">
                    Выберите направление для вашего путешествия
                  </p>
                </div>

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {[
                    { name: "Ташкент", country: "Узбекистан", emoji: "🇺🇿", desc: "Столица с богатой историей", color: "from-emerald-500 to-teal-500" },
                    { name: "Самарканд", country: "Узбекистан", emoji: "🏛️", desc: "Жемчужина Шёлкового пути", color: "from-amber-500 to-orange-500" },
                    { name: "Бухара", country: "Узбекистан", emoji: "🕌", desc: "Город древней архитектуры", color: "from-blue-500 to-indigo-500" },
                    { name: "Стамбул", country: "Турция", emoji: "🇹🇷", desc: "Между Европой и Азией", color: "from-rose-500 to-pink-500" },
                    { name: "Алматы", country: "Казахстан", emoji: "🇰🇿", desc: "Город у подножия гор", color: "from-cyan-500 to-blue-500" },
                    { name: "Дубай", country: "ОАЭ", emoji: "🇦🇪", desc: "Мегаполис роскоши и небоскрёбов", color: "from-yellow-500 to-amber-500" },
                    { name: "Сингапур", country: "Сингапур", emoji: "🇸🇬", desc: "Город будущего", color: "from-red-500 to-pink-500" },
                    { name: "Токио", country: "Япония", emoji: "🇯🇵", desc: "Традиции и технологии", color: "from-red-500 to-rose-500" },
                    { name: "Париж", country: "Франция", emoji: "🇫🇷", desc: "Город любви и искусства", color: "from-blue-500 to-indigo-500" },
                    { name: "Бангкок", country: "Таиланд", emoji: "🇹🇭", desc: "Город ангелов и храмов", color: "from-yellow-500 to-orange-500" },
                  ].map((city, i) => (
                    <button
                      key={i}
                      onClick={() => {
                        const input = document.querySelector('input[name="city"]');
                        if (input) {
                          input.value = city.name;
                          input.dispatchEvent(new Event("input", { bubbles: true }));
                        }
                      }}
                      className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 text-left shadow-sm transition-all hover:shadow-xl hover:-translate-y-1 dark:border-slate-800 dark:bg-slate-900"
                    >
                      <div className={`absolute inset-0 bg-gradient-to-br ${city.color} opacity-0 transition-opacity group-hover:opacity-10`}></div>
                      <div className="relative">
                        <div className="mb-4 text-4xl">{city.emoji}</div>
                        <h3 className="mb-1 text-xl font-bold text-slate-900 dark:text-white">
                          {city.name}
                        </h3>
                        <p className="text-sm text-slate-500 dark:text-slate-400">{city.country}</p>
                        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{city.desc}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </section>
          </>
        )}

        {/* Error */}
        {error && (
          <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
            <div className="rounded-2xl border border-red-200 bg-red-50 p-6 dark:border-red-800 dark:bg-red-900/20">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-red-100 dark:bg-red-900/30">
                  <svg className="h-6 w-6 text-red-600 dark:text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div className="flex-1">
                  <h3 className="mb-2 text-lg font-bold text-red-900 dark:text-red-200">Произошла ошибка</h3>
                  <p className="mb-4 text-sm text-red-700 dark:text-red-300 whitespace-pre-wrap">{error}</p>
                  {(error.includes("quota") || error.includes("rate") || error.includes("429")) && (
                    <div className="mb-4 rounded-xl border border-red-200 bg-red-100/50 p-4 dark:border-red-800 dark:bg-red-900/30">
                      <p className="mb-2 font-semibold text-red-800 dark:text-red-200">⏳ Лимит запросов исчерпан</p>
                      <ul className="list-inside list-disc text-sm text-red-700 dark:text-red-300 space-y-1">
                        <li>Подождите 1-2 минуты и нажмите "Создать маршрут" снова</li>
                        <li>Система автоматически попробует другие модели Groq</li>
                        <li>Или попробуйте один из доступных городов: Ташкент, Самарканд, Бухара, Стамбул, Алматы, Дубай, Сингапур, Токио, Париж, Бангкок</li>
                      </ul>
                    </div>
                  )}
                  <button
                    onClick={() => setError(null)}
                    className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 transition-colors"
                  >
                    Закрыть
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Form or Result */}
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          {loading ? (
            <LoadingSkeleton />
          ) : routeData ? (
            <RouteDisplay routeData={routeData} formData={formData} />
          ) : (
            <div id="form" className="mx-auto max-w-3xl py-12">
              <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-xl dark:border-slate-800 dark:bg-slate-900 sm:p-12">
                <div className="mb-8 text-center">
                  <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 shadow-lg shadow-blue-500/30">
                    <svg className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
                    Создайте маршрут
                  </h2>
                  <p className="mt-2 text-slate-600 dark:text-slate-400">
                    Заполните форму и получите персонализированный план путешествия
                  </p>
                </div>

                <TravelForm onSubmit={handleSubmit} loading={loading} />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
