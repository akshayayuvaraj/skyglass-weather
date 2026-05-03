// src/hooks/useWeather.js
import { useState, useCallback } from "react";
import axios from "axios";
import { findCity, DEFAULT_CITY } from "../data/weatherData";

// These variables pull from your .env file
const API_KEY  = process.env.REACT_APP_OWM_KEY;
const BASE_URL = "https://api.openweathermap.org/data/2.5";

// ─── Shape mapper: OWM response → app data shape ───────────────────────────
function mapCurrentWeather(current, forecastList) {
  const condition = mapCondition(current.weather[0].main);
  const days = buildForecastDays(forecastList);
  return {
    city:        current.name,
    country:     current.sys.country,
    temp:        Math.round(current.main.temp),
    feelsLike:   Math.round(current.main.feels_like),
    high:        Math.round(current.main.temp_max),
    low:         Math.round(current.main.temp_min),
    description: current.weather[0].description,
    condition,
    humidity:    current.main.humidity,
    uvIndex:     5, // Basic API doesn't include UV, using 5 as a realistic default
    windSpeed:   Math.round(current.wind.speed * 3.6), // m/s → km/h
    windDir:     degreesToDir(current.wind.deg),
    visibility:  Math.round((current.visibility || 10000) / 1000),
    pressure:    current.main.pressure,
    dewPoint:    Math.round(current.main.temp - ((100 - current.main.humidity) / 5)),
    sunrise:     formatTime(current.sys.sunrise),
    sunset:      formatTime(current.sys.sunset),
    forecast:    days,
  };
}

function mapCondition(main) {
  const map = {
    Clear: "sunny",
    Clouds: "cloudy",
    Rain: "rainy",
    Drizzle: "rainy",
    Thunderstorm: "stormy",
    Snow: "cloudy",
    Mist: "cloudy",
    Fog: "cloudy",
  };
  return map[main] || "clear";
}

function degreesToDir(deg) {
  const dirs = ["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"];
  return dirs[Math.round(deg / 22.5) % 16];
}

function formatTime(unix) {
  return new Date(unix * 1000).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
}

const DAY_LABELS = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
const WEATHER_ICONS = {
  Clear:"☀️", Clouds:"⛅", Rain:"🌧️", Drizzle:"🌦️", Thunderstorm:"⛈️", Snow:"❄️"
};

function buildForecastDays(list) {
  const grouped = {};
  list.forEach(item => {
    const date = item.dt_txt.split(" ")[0];
    if (!grouped[date]) grouped[date] = [];
    grouped[date].push(item);
  });
  return Object.entries(grouped).slice(0, 5).map(([date, items]) => {
    const high = Math.round(Math.max(...items.map(i => i.main.temp_max)));
    const low  = Math.round(Math.min(...items.map(i => i.main.temp_min)));
    const main = items[Math.floor(items.length / 2)].weather[0];
    const d = new Date(date);
    return {
      day:  DAY_LABELS[d.getDay()],
      icon: WEATHER_ICONS[main.main] || "⛅",
      high, low,
      desc: main.description,
    };
  });
}

// ─── Main Hook ─────────────────────────────────────────────────────────────
export function useWeather() {
  const [weather,   setWeather]   = useState(DEFAULT_CITY);
  const [loading,   setLoading]   = useState(false);
  const [toast,     setToast]     = useState(null);
  const [unit,      setUnit]      = useState("C");
  const [animKey,   setAnimKey]   = useState(0);

  const showToast = useCallback((message, type = "error") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  }, []);

  // Updated to prioritize Indian cities when searching
  async function fetchFromAPI(query) {
    if (!API_KEY) throw new Error("No API key");
    // Appending ",IN" ensures it finds Erode, Salem, etc., in India first
    const [currentRes, forecastRes] = await Promise.all([
      axios.get(`${BASE_URL}/weather?q=${encodeURIComponent(query)},IN&appid=${API_KEY}&units=metric`),
      axios.get(`${BASE_URL}/forecast?q=${encodeURIComponent(query)},IN&appid=${API_KEY}&units=metric`),
    ]);
    return mapCurrentWeather(currentRes.data, forecastRes.data.list);
  }

  const searchCity = useCallback(async (query) => {
    if (!query.trim()) return;
    setLoading(true);
    try {
      let data;
      if (API_KEY && API_KEY !== "your_key_here") {
        data = await fetchFromAPI(query);
      } else {
        await new Promise(r => setTimeout(r, 650));
        data = findCity(query);
        if (!data) throw new Error("City not found");
      }
      setWeather(data);
      setAnimKey(k => k + 1);
      showToast(`Loaded weather for ${data.city}`, "success");
    } catch (err) {
      const msg = err.response?.status === 401 
        ? "Invalid API Key. Check your .env file."
        : err.response?.status === 404
        ? `"${query}" not found in Tamil Nadu. Try: Erode, Salem, Trichy`
        : "Connect to the internet to load live weather.";
      showToast(msg, "error");
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  const detectLocation = useCallback(() => {
    if (!navigator.geolocation) {
      showToast("Geolocation not supported.", "error");
      return;
    }
    setLoading(true);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const { latitude: lat, longitude: lon } = pos.coords;
          if (API_KEY) {
            const [currentRes, forecastRes] = await Promise.all([
              axios.get(`${BASE_URL}/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`),
              axios.get(`${BASE_URL}/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`),
            ]);
            const data = mapCurrentWeather(currentRes.data, forecastRes.data.list);
            setWeather(data);
            setAnimKey(k => k + 1);
            showToast(`Located: ${data.city}`, "success");
          } else {
            showToast("Location detection requires an API key.", "error");
          }
        } catch {
          showToast("Failed to fetch local weather.", "error");
        } finally {
          setLoading(false);
        }
      },
      () => {
        setLoading(false);
        showToast("Location access denied.", "error");
      }
    );
  }, [showToast]);

  const toggleUnit = () => setUnit(u => u === "C" ? "F" : "C");
  const convertTemp = (c) => unit === "F" ? Math.round(c * 9 / 5 + 32) : c;

  return {
    weather, loading, toast, unit, animKey,
    searchCity, detectLocation, toggleUnit, convertTemp,
    clearToast: () => setToast(null),
  };
}