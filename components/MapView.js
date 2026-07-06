import { useEffect, useRef } from "react";

// Leaflet не работает на сервере, импортируем динамически
let L = null;

export default function MapView({ city, itinerary }) {
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);

  // Загружаем Leaflet только на клиенте
  useEffect(() => {
    if (L) return;

    const loadLeaflet = async () => {
      const leaflet = await import("leaflet");
      L = leaflet.default;

      // Импортируем стили
      const style = document.createElement("link");
      style.rel = "stylesheet";
      style.href = "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css";
      document.head.appendChild(style);

      // Исправление иконок Leaflet по умолчанию
      delete L.Icon.Default.prototype._getIconUrl;
      L.Icon.Default.mergeOptions({
        iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
        iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
        shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
      });
    };

    loadLeaflet();
  }, []);

  useEffect(() => {
    if (!mapRef.current || !L || !itinerary) return;

    if (mapInstanceRef.current) {
      mapInstanceRef.current.remove();
      mapInstanceRef.current = null;
    }

    const map = L.map(mapRef.current).setView([41.2995, 69.2401], 10);

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "© OpenStreetMap contributors",
      maxZoom: 19,
    }).addTo(map);

    mapInstanceRef.current = map;

    // Собираем все точки из маршрута
    const points = [];
    itinerary.forEach((day) => {
      ["morning", "afternoon", "evening"].forEach((period) => {
        (day[period] || []).forEach((item) => {
          if (item.lat && item.lng) {
            points.push({ ...item, day: day.dayNumber, period });
          }
        });
      });
    });

    // Добавляем маркеры
    const customIcon = L.divIcon({
      html: `<div style="background: #2563eb; color: white; border-radius: 50%; width: 28px; height: 28px; display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: bold; box-shadow: 0 2px 6px rgba(0,0,0,0.3);">📍</div>`,
      className: "",
      iconSize: [28, 28],
      iconAnchor: [14, 14],
    });

    points.forEach((point) => {
      const marker = L.marker([point.lat, point.lng], { icon: customIcon }).addTo(map);
      marker.bindPopup(`
        <div style="min-width: 200px; font-family: sans-serif;">
          <strong style="font-size: 14px;">${point.name}</strong><br>
          <span style="color: #666; font-size: 12px;">День ${point.day} · ${point.period}</span><br>
          ${point.description ? `<p style="margin-top: 6px; font-size: 12px; color: #444;">${point.description}</p>` : ""}
          ${point.cost ? `<p style="margin-top: 4px; font-size: 12px; color: #2563eb; font-weight: bold;">💰 ${point.cost}</p>` : ""}
        </div>
      `);
    });

    // Рисуем линии между точками
    if (points.length > 1) {
      const latlngs = points.map((p) => [p.lat, p.lng]);
      const polyline = L.polyline(latlngs, {
        color: "#2563eb",
        weight: 3,
        opacity: 0.7,
        dashArray: "10, 6",
      }).addTo(map);

      // Добавляем метки расстояний
      for (let i = 0; i < latlngs.length - 1; i++) {
        const dist = map.distance(latlngs[i], latlngs[i + 1]);
        const midLat = (latlngs[i][0] + latlngs[i + 1][0]) / 2;
        const midLng = (latlngs[i][1] + latlngs[i + 1][1]) / 2;

        if (dist > 500) {
          L.marker([midLat, midLng], {
            icon: L.divIcon({
              html: `<div style="background: white; border-radius: 12px; padding: 2px 8px; font-size: 11px; box-shadow: 0 1px 4px rgba(0,0,0,0.2); white-space: nowrap; font-weight: 500;">${(dist / 1000).toFixed(1)} км</div>`,
              className: "",
              iconSize: [60, 24],
              iconAnchor: [30, 12],
            }),
            interactive: false,
          }).addTo(map);
        }
      }

      map.fitBounds(polyline.getBounds(), { padding: [50, 50] });
    } else if (points.length === 1) {
      map.setView([points[0].lat, points[0].lng], 13);
    }

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [L, itinerary]);

  return (
    <div className="h-[500px] w-full overflow-hidden rounded-2xl border border-gray-200 shadow-sm dark:border-gray-700">
      <div ref={mapRef} className="h-full w-full" />
    </div>
  );
}
