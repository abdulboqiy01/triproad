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

    // Пытаемся получить данные из Groq
    let result;
    let useFallback = false;

    try {
      const systemPrompt = `Ты — профессиональный travel-консультант TripRoad. Твоя задача — создать детальный план путешествия на основе предоставленных данных.

ВАЖНО:
- Используй ТОЛЬКО реальные данные: настоящие названия отелей, ресторанов, достопримечательностей.
- НЕ придумывай вымышленные места. Если не знаешь точную информацию — укажи "Информация отсутствует".
- Все цены указывай в USD (для конвертации в другую валюту пользователь конвертирует сам).
- Структурируй ответ строго в формате JSON.
- Оптимизируй маршрут по географической близости объектов.
- Для каждого дня раздели на утро (08:00-12:00), день (12:00-17:00), вечер (17:00-22:00).

Верни ответ ТОЛЬКО в формате JSON, без дополнительного текста.`;

      const prompt = `Создай детальный план путешествия в город ${city}.

Данные поездки:
- Город: ${city}
- Категория отеля: ${hotelCategory}
- Общий бюджет: ${budget} ${currency}
- Валюта: ${currency}
- Предпочтения по ресторанам: ${restaurantPreference}
- Количество дней: ${days}
- Количество путешественников: ${travelers}
- Дата начала: ${startDate}
- Транспорт: ${transport}

Категория отеля:
- economy: бюджетные отели/хостелы, $15-40/ночь
- mid-range: комфортные отели, $40-100/ночь
- luxury: дорогие отели, $100+/ночь

Предпочтения по ресторанам:
- national: национальная кухня
- national-european: национальная и европейская кухня
- european: европейская кухня

Транспорт:
- plane: самолёт
- train: поезд
- car: автомобиль

Верни JSON в следующем формате:
{
  "city": "название города",
  "cityInfo": "краткая информация о городе",
  "hotels": [
    {
      "name": "название отеля",
      "category": "economy/mid-range/luxury",
      "price": 50,
      "totalCost": 150,
      "rating": 4.2,
      "address": "адрес",
      "description": "краткое описание",
      "lat": 41.2995,
      "lng": 69.2401
    }
  ],
  "restaurants": [
    {
      "name": "название ресторана",
      "cuisine": "тип кухни",
      "priceRange": "$$",
      "avgMealCost": 15,
      "totalCost": 90,
      "rating": 4.5,
      "address": "адрес",
      "description": "краткое описание",
      "lat": 41.2995,
      "lng": 69.2401
    }
  ],
  "itinerary": [
    {
      "dayNumber": 1,
      "date": "2025-01-15",
      "morning": [
        {
          "name": "название места",
          "time": "09:00",
          "description": "описание",
          "cost": 10,
          "address": "адрес",
          "lat": 41.2995,
          "lng": 69.2401,
          "distance": "0 км от начала",
          "duration": "5 мин"
        }
      ],
      "afternoon": [...],
      "evening": [...],
      "dailyCost": 120,
      "remainingBudget": 880
    }
  ],
  "totalCost": 500,
  "transportCost": 150,
  "attractionsCost": 80
}`;

      console.log("Попытка вызова Groq для города:", city);
      result = await callGroqStructured(prompt, systemPrompt);
      console.log("✅ Groq успешно ответил для:", city);

      // Постобработка: проверяем бюджет и корректируем если нужно
      const budgetNum = parseFloat(budget) || 1000;
      const daysNum = parseInt(days) || 3;
      const travelersNum = parseInt(travelers) || 2;

      // Получаем транспорт из city-database (он точнее)
      const prefMap = {
        "national": "national",
        "national-european": "mixed",
        "european": "european"
      };

      const transportCostFromDB = getTransportCost(city, transport) * travelersNum;

      // Принудительно устанавливаем transportCost из базы данных (он всегда корректен)
      result.transportCost = transportCostFromDB;

      // Пересчитываем totalCost если нужно
      if (result.totalCost && result.remainingBudget !== undefined) {
        result.totalCost = budgetNum - result.remainingBudget;
      }

      // Если Groq вернул totalCost и он превышает бюджет — корректируем
      if (result.totalCost && result.totalCost > budgetNum) {
        console.log("⚠️ Groq превысил бюджет:", result.totalCost, ">", budgetNum);

        // Сортируем отели по цене (берём самые дешёвые из категории)
        if (result.hotels && result.hotels.length > 0) {
          result.hotels.sort((a, b) => a.price - b.price);
          // Берём самый дешёвый отель
          const cheapestHotel = result.hotels[0];
          result.totalCost = result.totalCost - (result.hotels.reduce((s, h) => s + (h.totalCost || 0), 0)) + cheapestHotel.totalCost;
        }

        // Если всё ещё превышаем — уменьшаем рестораны
        if (result.totalCost > budgetNum && result.restaurants && result.restaurants.length > 0) {
          result.restaurants.sort((a, b) => (a.totalCost || 0) - (b.totalCost || 0));
          result.restaurants = result.restaurants.slice(0, Math.ceil(result.restaurants.length / 2));
          result.totalCost = result.restaurants.reduce((s, r) => s + (r.totalCost || 0), 0) +
            (result.hotels[0]?.totalCost || 0) +
            (result.transportCost || 0) +
            (result.attractionsCost || 0);
        }

        // Финальная проверка
        if (result.totalCost > budgetNum) {
          result.budgetWarning = `Маршрут адаптирован под ваш бюджет. Некоторые услуги были заменены на более доступные.`;
        }
      }

      result.totalCost = Math.min(result.totalCost, budgetNum);
      result.remainingBudget = budgetNum - result.totalCost;
    } catch (groqError) {
      console.log("❌ Groq недоступен для", city, ":", groqError.message);
      useFallback = true;

      // Конвертируем предпочтения
      const prefMap = {
        "national": "national",
        "national-european": "mixed",
        "european": "european"
      };

      const cityData = getCityData(
        city,
        hotelCategory,
        prefMap[restaurantPreference] || "mixed",
        days,
        travelers,
        transport,
        budget  // ← передаём бюджет
      );

      if (cityData.error) {
        return res.status(400).json({
          error: cityData.error,
          budgetWarning: cityData.budgetWarning || null
        });
      }

      result = cityData;
    }

    // Добавляем метаданные
    const response = {
      success: true,
      data: {
        ...result,
        _source: useFallback ? "city-database" : "groq-ai"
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
