export const fetchKyivWeather = async () => {
  try {
    // Використовуємо безкоштовне open-meteo API для Києва
    const response = await fetch(
      "https://api.open-meteo.com/v1/forecast?latitude=50.4547&longitude=30.5238&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code"
    );
    if (!response.ok) throw new Error("Помилка завантаження погоди");
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Помилка API:", error);
    return null;
  }
};