import React from "react";
import SearchBar  from "./components/SearchBar";
import MainWeather from "./components/MainWeather";
import MetricGrid  from "./components/MetricGrid";
import ForecastCard from "./components/ForecastCard";
import Toast        from "./components/Toast";
import { CloudBackground } from "./components/CloudBackground"; // New 3D Animation
import { useWeather } from "./hooks/useWeather";

// Map weather condition → CSS class for gradient background
const BG_MAP = {
  sunny:  "bg-sunny",
  clear:  "bg-clear",
  cloudy: "bg-cloudy",
  rainy:  "bg-rainy",
  night:  "bg-night",
  stormy: "bg-stormy",
};

export default function App() {
  const {
    weather,
    loading,
    toast,
    unit,
    animKey,
    searchCity,
    detectLocation,
    toggleUnit,
    convertTemp,
    clearToast,
  } = useWeather();

  const bgClass = BG_MAP[weather.condition] || "bg-clear";

  return (
    <div
      className={`relative overflow-hidden ${bgClass}`}
      style={{
        minHeight: "100vh",
        transition: "background 1.2s ease",
      }}
    >
      {/* ── 3D Animation Layer ────────────────────────────────────── */}
      <CloudBackground condition={weather.condition} />

      {/* ── UI Content Layer (Relative z-10 to stay above clouds) ── */}
      <div className="relative z-10 p-6 md:p-8">
        
        {/* Toast notifications */}
        {toast && (
          <Toast
            message={toast.message}
            type={toast.type}
            onClose={clearToast}
          />
        )}

        {/* Main content column */}
        <div
          key={animKey}
          style={{
            maxWidth: "800px",
            margin: "0 auto",
          }}
        >
          {/* ── Header bar ───────────────────────────────────────────── */}
          <div
            className="stagger-1"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: "24px",
            }}
          >
            {/* Brand */}
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <span style={{ fontSize: "18px" }}>🌐</span>
              <span
                style={{
                  fontWeight: "600",
                  fontSize: "13px",
                  letterSpacing: "2px",
                  color: "rgba(255,255,255,0.45)",
                  textTransform: "uppercase",
                }}
              >
                Skyglass
              </span>
            </div>

            {/* Unit toggle */}
            <div
              style={{
                display: "flex",
                background: "rgba(255,255,255,0.07)",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: "50px",
                padding: "4px",
                gap: "2px",
              }}
            >
              {["C", "F"].map(u => (
                <button
                  key={u}
                  onClick={toggleUnit}
                  style={{
                    padding: "5px 16px",
                    borderRadius: "50px",
                    border: "none",
                    background: unit === u ? "rgba(255,255,255,0.2)" : "none",
                    color: unit === u ? "#fff" : "rgba(255,255,255,0.45)",
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: "13px",
                    fontWeight: "500",
                    cursor: "pointer",
                    transition: "all 0.2s ease",
                  }}
                >
                  °{u}
                </button>
              ))}
            </div>
          </div>

          {/* ── Search bar ────────────────────────────────────────────── */}
          <div className="stagger-1" style={{ marginBottom: "24px" }}>
            <SearchBar
              onSearch={searchCity}
              onLocate={detectLocation}
              loading={loading}
            />
          </div>

          {/* ── Main weather hero ─────────────────────────────────────── */}
          <MainWeather
            weather={weather}
            convertTemp={convertTemp}
            unit={unit}
          />

          {/* ── Metric bento grid ────────────────────────────────────── */}
          <MetricGrid
            weather={weather}
            convertTemp={convertTemp}
            unit={unit}
          />

          {/* ── 5-day forecast ────────────────────────────────────────── */}
          <ForecastCard
            forecast={weather.forecast}
            convertTemp={convertTemp}
            unit={unit}
          />

          {/* ── Footer ───────────────────────────────────────────────── */}
          <div
            className="stagger-7"
            style={{
              textAlign: "center",
              padding: "8px 0 4px",
              marginTop: "4px",
            }}
          >
            <p
              style={{
                fontSize: "11px",
                color: "rgba(255,255,255,0.18)",
                letterSpacing: "0.5px",
              }}
            >
              Skyglass · {weather.city} · Live Data via OWM
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}