import { callGroqStructured } from "@/utils/groq";
import { getCityData } from "@/utils/cityDatabase";

export const config = {
  api: {
    bodyParser: true,
  },
};

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Метод не поддерживается" });
  }

  try {
    const { city, hotelCategory, budget, currency, restaurantPreference, days, travelers, startDate, transport } = req.body;

    if (!city || !budget || !days || !travelers || !startDate) {
      return res.status(400).json({ error: "Заполнены не все обязательные поля" });
    }

    const prefMap = {
      "national": "national",
      "national-european": "mixed",
      "european": "european"
    };

    // 1. Всегда сначала получаем данные из нашей базы (код приложения выбирает места)
    let cityData = getCityData(
      city,
      hotelCategory,
      prefMap[restaurantPreference] || "mixed",
      days,
      travelers,
      transport,
      budget
    );

    if (cityData.error) {
      return res.status(400).json({
        error: cityData.error,
        budgetWarning: cityData.budgetWarning || null
      });
    }

    let result = cityData;
    let useFallback = true;

    // 2. Пытаемся использовать Groq AI только для обогащения описаний
    try {
      const systemPrompt = `Ты — профессиональный travel-консультант и копирайтер TripRoad.
Твоя задача — взять предоставленный JSON-объект маршрута и переписать поля "description" для отелей, ресторанов и элементов itinerary (утро, день, вечер), чтобы они звучали красиво, привлекательно и профессионально, как в дорогом журнале о путешествиях.
НЕ меняй цены, координаты, названия мест, время, бюджеты или общую структуру JSON. Не добавляй новые ключи.
Верни ТОЛЬКО валидный JSON с обновленными описаниями. Без markdown-форматирования текста, только JSON.`;

      const prompt = `Вот сгенерированный маршрут в город ${city}.
Пожалуйста, улучши все поля "description" (сделай их более красочными и вовлекающими, 1-3 предложения).
JSON:
${JSON.stringify(result)}`;

      console.log("Попытка вызова Groq для обогащения описаний города:", city);
      const enrichedResult = await callGroqStructured(prompt, systemPrompt);
      
      // Базовая проверка, что структура не сломалась
      if (enrichedResult && enrichedResult.itinerary && enrichedResult.hotels) {
        result = enrichedResult;
        useFallback = false;
        console.log("✅ Groq успешно обогатил описания для:", city);
      }
    } catch (groqError) {
      console.log("❌ Groq недоступен или вернул ошибку, используем базовые описания:", groqError.message);
    }

    // Добавляем метаданные
    const response = {
      success: true,
      data: {
        ...result,
        _source: useFallback ? "city-database" : "groq-ai-enriched"
      }
    };

    return res.status(200).json(response);
  } catch (error) {
    console.error("API Error:", error);
    return res.status(500).json({
      error: error.message || "Ошибка при генерации маршрута",
    });
  }
}
