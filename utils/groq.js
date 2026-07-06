import Groq from "groq-sdk";

const GROQ_API_KEY = process.env.GROQ_API_KEY;

// Список моделей для автоматического переключения (в порядке приоритета)
// Сначала самые дешёвые и быстрые — экономим деньги
const MODELS = [
  "gemma2-9b-it",           // Самый дешёвый: $0.08/M tokens
  "llama-3.1-8b-instant",   // Дешёвый: $0.10/M tokens
  "llama3-8b-8192",         // Дешёвый: $0.05/M tokens
  "mixtral-8x7b-32768",     // Средний: $0.27/M tokens
  "llama3-70b-8192",        // Дорогой: $0.59/M tokens
  "llama-3.3-70b-versatile", // Самый дорогой: $0.59/M tokens — последний резерв
];

let groqClient = null;

function getGroqClient() {
  if (!groqClient && GROQ_API_KEY) {
    groqClient = new Groq({ apiKey: GROQ_API_KEY });
  }
  return groqClient;
}

export async function callGroq(prompt, systemPrompt) {
  if (!GROQ_API_KEY) {
    throw new Error("GROQ_API_KEY не настроен в .env.local");
  }

  let lastError = null;

  // Пробуем каждую модель по очереди
  for (const model of MODELS) {
    try {
      const groq = getGroqClient();

      const messages = [];
      if (systemPrompt) {
        messages.push({ role: "system", content: systemPrompt });
      }
      messages.push({ role: "user", content: prompt });

      const response = await groq.chat.completions.create({
        messages,
        model,
        temperature: 0.7,
        max_tokens: 4096,
        top_p: 0.95,
      });

      const text = response.choices?.[0]?.message?.content || "";

      if (!text) {
        throw new Error("Модель вернула пустой ответ");
      }

      return { text, usedModel: model };
    } catch (err) {
      console.log(`Модель ${model} — ошибка:`, err.message);
      lastError = err.message;

      // Если это ошибка авторизации или ключа — прекращаем попытки
      if (err.status === 401 || err.status === 403) {
        break;
      }
    }
  }

  throw new Error(
    `Не удалось вызвать Groq API. Все модели недоступны. ` +
    `Последняя ошибка: ${lastError || "неизвестная"}. ` +
    `Проверьте GROQ_API_KEY в .env.local на https://console.groq.com/keys`
  );
}

export async function callGroqStructured(prompt, systemPrompt) {
  const { text, usedModel } = await callGroq(prompt, systemPrompt);
  console.log(`✅ Groq модель: ${usedModel}`);
  console.log(`Groq ответ (первые 200 символов):`, text.substring(0, 200));

  // Извлекаем JSON из ответа (может быть в ```json ... ```)
  const jsonMatch = text.match(/```(?:json)?\s*([\s\S]*?)```/);
  const jsonString = jsonMatch ? jsonMatch[1].trim() : text.trim();

  try {
    const parsed = JSON.parse(jsonString);
    console.log("✅ JSON распарсен успешно");
    return parsed;
  } catch (parseError) {
    console.log("❌ JSON парсинг не удался, пробуем найти { ... }");
    // Если парсинг не удался, пробуем найти первый { ... }
    const firstBrace = text.indexOf("{");
    const lastBrace = text.lastIndexOf("}");
    if (firstBrace !== -1 && lastBrace !== -1) {
      const slice = text.slice(firstBrace, lastBrace + 1);
      console.log("Найден JSON срез (первые 200):", slice.substring(0, 200));
      try {
        return JSON.parse(slice);
      } catch (e2) {
        console.log("❌ JSON срез тоже не распарсился:", e2.message);
      }
    }
    throw new Error("Не удалось распарсить JSON из ответа Groq. Ответ: " + text.substring(0, 500));
  }
}
