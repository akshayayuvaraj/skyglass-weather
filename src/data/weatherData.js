// src/data/weatherData.js
export const CITIES = {
  coimbatore: {
    city: "Coimbatore", country: "IN",
    temp: 34, feelsLike: 38, high: 36, low: 25,
    description: "Sunny & Warm", condition: "sunny",
    humidity: 45, uvIndex: 10, windSpeed: 12, windDir: "SW",
    visibility: 10, pressure: 1009, dewPoint: 18, sunrise: "06:12", sunset: "18:40",
    forecast: [
      { day: "Thu", icon: "☀️", high: 36, low: 25, desc: "Sunny" },
      { day: "Fri", icon: "☀️", high: 37, low: 26, desc: "Clear" },
      { day: "Sat", icon: "⛅", high: 34, low: 24, desc: "Partly Cloudy" },
      { day: "Sun", icon: "🌦️", high: 32, low: 23, desc: "Light Rain" },
      { day: "Mon", icon: "☀️", high: 35, low: 25, desc: "Sunny" },
    ],
  },
  chennai: {
    city: "Chennai", country: "IN",
    temp: 32, feelsLike: 40, high: 35, low: 27,
    description: "Humid & Sunny", condition: "sunny",
    humidity: 75, uvIndex: 11, windSpeed: 15, windDir: "SE",
    visibility: 8, pressure: 1005, dewPoint: 26, sunrise: "05:58", sunset: "18:25",
    forecast: [
      { day: "Thu", icon: "☀️", high: 35, low: 27, desc: "Very Hot" },
      { day: "Fri", icon: "🌤️", high: 36, low: 28, desc: "Partly Cloudy" },
      { day: "Sat", icon: "🌦️", high: 33, low: 26, desc: "Humid Showers" },
      { day: "Sun", icon: "⛈️", high: 31, low: 25, desc: "Thunderstorm" },
      { day: "Mon", icon: "🌤️", high: 34, low: 27, desc: "Clear Skies" },
    ],
  },
  madurai: {
    city: "Madurai", country: "IN",
    temp: 37, feelsLike: 41, high: 39, low: 28,
    description: "Scorching Heat", condition: "sunny",
    humidity: 30, uvIndex: 11, windSpeed: 10, windDir: "W",
    visibility: 12, pressure: 1007, dewPoint: 19, sunrise: "06:05", sunset: "18:35",
    forecast: [
      { day: "Thu", icon: "☀️", high: 39, low: 28, desc: "Extreme Heat" },
      { day: "Fri", icon: "☀️", high: 40, low: 29, desc: "Scorching" },
      { day: "Sat", icon: "☀️", high: 38, low: 27, desc: "Sunny" },
      { day: "Sun", icon: "⛅", high: 36, low: 26, desc: "Mostly Sunny" },
      { day: "Mon", icon: "☀️", high: 39, low: 28, desc: "Heat Wave" },
    ],
  },
};

export const CONDITION_ICONS = {
  sunny: "☀️", clear: "🌙", cloudy: "⛅", rainy: "🌧️", night: "🌌", stormy: "⛈️",
};

export const UV_LEVELS = [
  { max: 2, label: "Low", color: "#4ade80", bg: "rgba(74,222,128,0.15)" },
  { max: 5, label: "Moderate", color: "#facc15", bg: "rgba(250,204,21,0.15)" },
  { max: 7, label: "High", color: "#fb923c", bg: "rgba(251,146,60,0.15)" },
  { max: 10, label: "Very High", color: "#f87171", bg: "rgba(248,113,113,0.15)" },
  { max: 99, label: "Extreme", color: "#c084fc", bg: "rgba(192,132,252,0.15)" },
];

export function getUVLevel(uv) {
  return UV_LEVELS.find(l => uv <= l.max) || UV_LEVELS[UV_LEVELS.length - 1];
}

export function toF(c) { return Math.round(c * 9 / 5 + 32); }

export function findCity(query) {
  const key = query.toLowerCase().trim();
  if (CITIES[key]) return CITIES[key];
  const partial = Object.keys(CITIES).find(k => k.includes(key) || key.includes(k));
  return partial ? CITIES[partial] : null;
}

export const DEFAULT_CITY = CITIES.coimbatore;