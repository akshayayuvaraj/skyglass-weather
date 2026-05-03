// src/components/MainWeather.jsx
import React from "react";
import { Droplets, Wind, Thermometer } from "lucide-react";
import { CONDITION_ICONS } from "../data/weatherData";
import { motion } from "framer-motion";

function getGreeting() {
  const h = new Date().getHours();
  if (h < 5)  return "Still up?";
  if (h < 12) return "Good morning";
  if (h < 17) return "Good afternoon";
  if (h < 20) return "Good evening";
  return "Good night";
}

function formatDate() {
  return new Date().toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function MainWeather({ weather, convertTemp, unit }) {
  const icon = CONDITION_ICONS[weather.condition] || "🌤️";
  const temp = convertTemp(weather.temp);
  const feels = convertTemp(weather.feelsLike);
  const hi = convertTemp(weather.high);
  const lo = convertTemp(weather.low);

  return (
    <div
      className="glass-strong stagger-2"
      style={{ borderRadius: "24px", padding: "32px", marginBottom: "14px" }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
          gap: "20px",
          flexWrap: "wrap",
        }}
      >
        {/* Left — text info */}
        <div>
          {/* Date / greeting */}
          <p
            style={{
              fontSize: "11px",
              fontWeight: "600",
              letterSpacing: "1.4px",
              color: "rgba(255,255,255,0.35)",
              textTransform: "uppercase",
              marginBottom: "10px",
            }}
          >
            {getGreeting()} · {formatDate()}
          </p>

          {/* City */}
          <h1
            style={{
              fontSize: "clamp(22px, 5vw, 30px)",
              fontWeight: "500",
              color: "#fff",
              letterSpacing: "-0.5px",
              lineHeight: 1.1,
            }}
          >
            {weather.city}
            <span
              style={{
                fontSize: "14px",
                fontWeight: "400",
                color: "rgba(255,255,255,0.45)",
                marginLeft: "10px",
                letterSpacing: "1px",
              }}
            >
              {weather.country}
            </span>
          </h1>

          <p
            style={{
              fontSize: "15px",
              color: "rgba(255,255,255,0.55)",
              marginTop: "5px",
              textTransform: "capitalize",
            }}
          >
            {weather.description}
          </p>

          {/* Big temperature */}
          <div style={{ display: "flex", alignItems: "flex-start", marginTop: "20px", gap: "2px" }}>
            <span
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "clamp(64px, 12vw, 96px)",
                fontWeight: "300",
                lineHeight: 1,
                color: "#fff",
                letterSpacing: "-4px",
              }}
            >
              {temp}
            </span>
            <span
              style={{
                fontSize: "clamp(28px, 5vw, 42px)",
                fontWeight: "300",
                color: "rgba(255,255,255,0.55)",
                marginTop: "6px",
              }}
            >
              °{unit}
            </span>
          </div>

          {/* Feels like + H/L */}
          <div
            style={{
              display: "flex",
              gap: "16px",
              marginTop: "10px",
              flexWrap: "wrap",
            }}
          >
            <span
              style={{
                display: "flex",
                alignItems: "center",
                gap: "4px",
                fontSize: "13px",
                color: "rgba(255,255,255,0.45)",
              }}
            >
              <Thermometer size={13} />
              Feels {feels}°
            </span>
            <span
              style={{ fontSize: "13px", color: "rgba(255,255,255,0.45)" }}
            >
              H:{hi}° · L:{lo}°
            </span>
          </div>

          {/* Sunrise / Sunset */}
          <div
            style={{
              display: "flex",
              gap: "20px",
              marginTop: "14px",
            }}
          >
            <span style={{ fontSize: "12px", color: "rgba(255,255,255,0.35)" }}>
              🌅 {weather.sunrise}
            </span>
            <span style={{ fontSize: "12px", color: "rgba(255,255,255,0.35)" }}>
              🌇 {weather.sunset}
            </span>
          </div>
        </div>

        {/* Right — floating weather icon */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "12px",
            paddingTop: "4px",
          }}
        >
          <span
            className="animate-float"
            style={{
              fontSize: "clamp(56px, 10vw, 80px)",
              lineHeight: 1,
              filter: "drop-shadow(0 12px 32px rgba(0,0,0,0.4))",
            }}
          >
            {icon}
          </span>
          {/* Quick stats under icon */}
          <div
            style={{
              display: "flex",
              gap: "12px",
              background: "rgba(255,255,255,0.07)",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: "50px",
              padding: "6px 14px",
            }}
          >
            <span
              style={{
                display: "flex",
                alignItems: "center",
                gap: "4px",
                fontSize: "12px",
                color: "rgba(255,255,255,0.6)",
              }}
            >
              <Droplets size={11} />
              {weather.humidity}%
            </span>
            <span
              style={{
                display: "flex",
                alignItems: "center",
                gap: "4px",
                fontSize: "12px",
                color: "rgba(255,255,255,0.6)",
              }}
            >
              <Wind size={11} />
              {weather.windSpeed}
              <span style={{ fontSize: "10px", opacity: 0.6 }}>km/h</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}