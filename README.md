# 🌐 Skyglass — Premium Weather Dashboard

A glassmorphic, Apple-inspired weather dashboard built with React, Tailwind CSS, and Framer Motion.

## Features

- 🎨 Dynamic gradient backgrounds per weather condition
- 💎 Glassmorphic depth with backdrop-blur panels
- 🌡️ Current weather with feels-like, high/low, sunrise/sunset
- 📊 Bento grid metrics — Humidity, Wind, UV Index, Visibility, Pressure, Dew Point
- 📅 5-day forecast with hover animations
- 🔄 Celsius / Fahrenheit toggle
- 📍 Geolocation auto-detect (requires API key)
- 🔔 Elegant toast notifications (no browser alerts)
- ✨ Staggered entrance animations

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Add your OpenWeatherMap API key
cp .env.example .env
# Edit .env and paste your key

# 3. Start the dev server
npm start
```

The app works in **demo mode** without an API key — it uses built-in mock data for: London, Tokyo, New York, Sydney, Dubai, Mumbai, Paris, Singapore.

## Get a Free API Key

1. Sign up at [openweathermap.org](https://openweathermap.org/api)
2. Copy your key from the API Keys dashboard
3. Paste it in `.env` as `REACT_APP_OWM_KEY`

## File Structure

```
src/
├── App.js                    # Root component + layout
├── index.js                  # React entry point
├── index.css                 # Global styles + glass utilities + animations
│
├── components/
│   ├── SearchBar.jsx         # City search with geolocation button
│   ├── MainWeather.jsx       # Hero temperature display
│   ├── MetricGrid.jsx        # Bento grid of weather metrics
│   ├── ForecastCard.jsx      # 5-day forecast strip
│   └── Toast.jsx             # Animated toast notifications
│
├── hooks/
│   └── useWeather.js         # All weather state + API/mock logic
│
└── data/
    └── weatherData.js        # Mock data, UV levels, helpers
```

## Tech Stack

| Feature       | Library               |
|---------------|-----------------------|
| UI Framework  | React 18              |
| Styling       | Tailwind CSS          |
| Animations    | Framer Motion         |
| Icons         | Lucide React          |
| HTTP Client   | Axios                 |
| Fonts         | DM Sans + DM Mono     |

## Switching to Live Data

The `useWeather` hook is already wired for live API calls. When `REACT_APP_OWM_KEY` is set:

- Search calls `/data/2.5/weather` + `/data/2.5/forecast`
- Geolocation calls both endpoints with `lat` / `lon`
- All responses are mapped to the same internal shape as mock data

No component changes needed — just add the key.