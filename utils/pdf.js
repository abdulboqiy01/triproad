import jsPDF from "jspdf";
import "jspdf-autotable";
import { formatCurrency } from "./currencies";

export function exportToPDF(routeData) {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();

  // Заголовок
  doc.setFontSize(22);
  doc.setTextColor(30, 64, 175);
  doc.text("TripRoad - План путешествия", pageWidth / 2, 20, { align: "center" });

  doc.setFontSize(12);
  doc.setTextColor(80, 80, 80);
  doc.text(
    `${routeData.city} | ${routeData.startDate} - ${routeData.endDate}`,
    pageWidth / 2,
    30,
    { align: "center" }
  );

  let y = 45;

  // Информация о поездке
  doc.setFontSize(14);
  doc.setTextColor(30, 64, 175);
  doc.text("Информация о поездке", 14, y);
  y += 8;

  doc.setFontSize(10);
  doc.setTextColor(60, 60, 60);
  const tripInfo = [
    ["Город", routeData.city],
    ["Транспорт", routeData.transport],
    ["Дней", routeData.days],
    ["Путешественников", routeData.travelers],
    ["Категория отеля", routeData.hotelCategory],
    ["Бюджет", formatCurrency(routeData.budget, routeData.currency)],
    ["Валюта", routeData.currency],
  ];
  tripInfo.forEach(([label, value]) => {
    doc.setFont(undefined, "bold");
    doc.text(`${label}:`, 14, y);
    doc.setFont(undefined, "normal");
    doc.text(`${value}`, 60, y);
    y += 6;
  });

  y += 8;

  // Отели
  if (routeData.hotels && routeData.hotels.length > 0) {
    doc.setFontSize(14);
    doc.setTextColor(30, 64, 175);
    doc.text("Рекомендуемые отели", 14, y);
    y += 6;

    const hotelData = routeData.hotels.map((h, i) => [
      i + 1,
      h.name,
      h.category || routeData.hotelCategory,
      h.price ? formatCurrency(h.price, routeData.currency) : "N/A",
      h.rating ? `${h.rating}/5` : "N/A",
      h.address || "N/A",
    ]);

    doc.autoTable({
      startY: y,
      head: [["#", "Название", "Категория", "Цена/ночь", "Рейтинг", "Адрес"]],
      body: hotelData,
      theme: "striped",
      headStyles: { fillColor: [30, 64, 175] },
      styles: { fontSize: 8 },
    });

    y = doc.lastAutoTable.finalY + 10;
  }

  // Рестораны
  if (routeData.restaurants && routeData.restaurants.length > 0) {
    if (y > 230) {
      doc.addPage();
      y = 20;
    }
    doc.setFontSize(14);
    doc.setTextColor(30, 64, 175);
    doc.text("Рекомендуемые рестораны", 14, y);
    y += 6;

    const restaurantData = routeData.restaurants.map((r, i) => [
      i + 1,
      r.name,
      r.cuisine || "N/A",
      r.priceRange || "N/A",
      r.rating ? `${r.rating}/5` : "N/A",
      r.address || "N/A",
    ]);

    doc.autoTable({
      startY: y,
      head: [["#", "Название", "Кухня", "Диапазон цен", "Рейтинг", "Адрес"]],
      body: restaurantData,
      theme: "striped",
      headStyles: { fillColor: [30, 64, 175] },
      styles: { fontSize: 8 },
    });

    y = doc.lastAutoTable.finalY + 10;
  }

  // По дням
  if (routeData.itinerary && routeData.itinerary.length > 0) {
    if (y > 200) {
      doc.addPage();
      y = 20;
    }
    doc.setFontSize(14);
    doc.setTextColor(30, 64, 175);
    doc.text("План по дням", 14, y);
    y += 8;

    routeData.itinerary.forEach((day, dayIndex) => {
      if (y > 240) {
        doc.addPage();
        y = 20;
      }

      doc.setFontSize(12);
      doc.setTextColor(30, 64, 175);
      doc.text(`День ${dayIndex + 1}: ${day.date || ""}`, 14, y);
      y += 7;

      const sections = [
        { title: "Утро", key: "morning" },
        { title: "День", key: "afternoon" },
        { title: "Вечер", key: "evening" },
      ];

      sections.forEach(({ title, key }) => {
        const items = day[key] || [];
        if (items.length > 0) {
          doc.setFontSize(10);
          doc.setTextColor(80, 80, 80);
          doc.setFont(undefined, "bold");
          doc.text(`${title}:`, 18, y);
          doc.setFont(undefined, "normal");
          y += 5;

          items.forEach((item) => {
            doc.setFontSize(9);
            doc.setTextColor(60, 60, 60);
            const time = item.time || "";
            const name = item.name || "";
            const desc = item.description || "";
            const cost = item.cost ? formatCurrency(item.cost, routeData.currency) : "";

            let line = `${time}  ${name}`;
            if (desc) line += ` — ${desc}`;
            if (cost) line += ` (${cost})`;

            doc.text(line, 22, y);
            y += 5;
          });

          y += 3;
        }
      });

      // Расходы за день
      if (day.dailyCost !== undefined) {
        doc.setFontSize(10);
        doc.setTextColor(30, 64, 175);
        doc.setFont(undefined, "bold");
        doc.text(
          `Расходы за день: ${formatCurrency(day.dailyCost, routeData.currency)}`,
          14,
          y
        );
        doc.setFont(undefined, "normal");
        y += 8;
      }

      // Оставшийся бюджет
      if (day.remainingBudget !== undefined) {
        doc.setFontSize(10);
        doc.setTextColor(16, 185, 129);
        doc.text(
          `Остаток бюджета: ${formatCurrency(day.remainingBudget, routeData.currency)}`,
          14,
          y
        );
        y += 10;
      }

      y += 4;
    });
  }

  // Общая стоимость
  if (routeData.totalCost !== undefined) {
    const lastPageY = doc.internal.pageSize.getHeight() - 30;
    if (y > lastPageY - 40) {
      doc.addPage();
      y = 20;
    }

    doc.setFontSize(14);
    doc.setTextColor(30, 64, 175);
    doc.text("Итоговая стоимость", 14, y);
    y += 8;

    doc.setFontSize(12);
    doc.setTextColor(60, 60, 60);
    doc.text(
      `Общая стоимость: ${formatCurrency(routeData.totalCost, routeData.currency)}`,
      14,
      y
    );
    y += 7;

    if (routeData.remainingBudget !== undefined) {
      doc.setTextColor(16, 185, 129);
      doc.text(
        `Остаток бюджета: ${formatCurrency(routeData.remainingBudget, routeData.currency)}`,
        14,
        y
      );
    }
  }

  doc.save(`TripRoad_${routeData.city}_${routeData.startDate}.pdf`);
}
