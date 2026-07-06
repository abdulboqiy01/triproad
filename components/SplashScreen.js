import { useEffect, useState } from "react";

export default function SplashScreen() {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState(0); // 0: logo, 1: text, 2: fade out

  useEffect(() => {
    // Анимация прогресса
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 2;
      });
    }, 30);

    // Смена фаз
    setTimeout(() => setPhase(1), 500);
    setTimeout(() => setPhase(2), 2500);
    setTimeout(() => {
      document.body.style.overflow = "";
    }, 2800);

    return () => {
      clearInterval(progressInterval);
    };
  }, []);

  return (
    <div
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-gradient-to-br from-slate-950 via-blue-950 to-slate-950 transition-all duration-700 ${
        phase === 2 ? "opacity-0 scale-110" : "opacity-100 scale-100"
      }`}
    >
      {/* Анимированный фон с частицами */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-blue-500/20"
            style={{
              width: `${Math.random() * 4 + 2}px`,
              height: `${Math.random() * 4 + 2}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float ${Math.random() * 6 + 4}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 2}s`,
            }}
          />
        ))}
      </div>

      {/* Градиентные круги */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-blue-500/10 blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-purple-500/10 blur-3xl animate-pulse" style={{ animationDelay: "1s" }}></div>
      </div>

      {/* Логотип */}
      <div className="relative z-10 mb-8">
        <div className="relative">
          {/* Кольцо анимации */}
          <div
            className="absolute inset-0 rounded-full border-2 border-blue-500/30"
            style={{ animation: "spin 3s linear infinite" }}
          ></div>
          <div
            className="absolute -inset-2 rounded-full border-2 border-dashed border-purple-500/20"
            style={{ animation: "spin 4s linear infinite reverse" }}
          ></div>
          
          {/* Основной логотип */}
          <div className="relative flex h-24 w-24 items-center justify-center rounded-3xl bg-gradient-to-br from-blue-500 to-purple-600 shadow-2xl shadow-blue-500/50">
            <svg
              className="h-12 w-12 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 3c-4.97 0-9 1.34-9 3v0c0 1.66 1.03 3.1 2.5 3.74C6.16 11.2 7.5 12.54 7.5 14.25V15h9v-.75c0-1.71 1.34-3.05 3-3.51C19.97 10.1 21 8.66 21 7v0c0-1.66-1.03-3.1-2.5-3.74C17.34 2.8 15.03 2.25 12.75 2.15 12.5 2.13 12.25 2.12 12 2.12V3zM12 3v11m0 0l-3-3m3 3l3-3"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* Название */}
      <div className={`relative z-10 mb-4 text-center transition-all duration-700 ${phase >= 1 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
        <h1 className="text-5xl font-extrabold tracking-tight">
          <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            TripRoad
          </span>
        </h1>
        <p className="mt-3 text-lg font-medium text-slate-400">
          AI-powered travel planning
        </p>
      </div>

      {/* Прогресс бар */}
      <div className={`relative z-10 mt-8 w-64 transition-all duration-700 ${phase >= 1 ? "opacity-100" : "opacity-0"}`}>
        <div className="h-1 w-full overflow-hidden rounded-full bg-slate-800">
          <div
            className="h-full rounded-full bg-gradient-to-r from-blue-500 to-purple-600 transition-all duration-300"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
        <p className="mt-3 text-center text-sm text-slate-500">
          Загрузка... {progress}%
        </p>
      </div>

      {/* Футер */}
      <div className={`absolute bottom-8 text-center transition-all duration-700 ${phase >= 1 ? "opacity-100" : "opacity-0"}`}>
        <p className="text-xs text-slate-600">
          © 2025 TripRoad. All rights reserved.
        </p>
      </div>
    </div>
  );
}
