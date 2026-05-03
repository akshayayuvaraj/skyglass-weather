// src/components/MetricGrid.jsx
import React from "react";
import { Droplets, Wind, Eye, Gauge, Compass, Thermometer } from "lucide-react";
import { getUVLevel } from "../data/weatherData";

function MetricCard({ icon, label, value, unit, sub, children, style = {}, delay = 0 }) {
  return (
    <div
      className={`stagger-${Math.min(delay + 3, 7)}`}
      style={{
        padding: "18px 20px",
        borderRadius: "18px",
        background: "rgba(255,255,255,0.05)",
        border: "1px solid rgba(255,255,255,0.08)",
        transition: "all 0.3s ease",
        cursor: "default",
        ...style,
      }}
      onMouseEnter={e => {
        e.currentTarget.style.background = "rgba(255,255,255,0.09)";
        e.currentTarget.style.borderColor = "rgba(255,255,255,0.18)";
        e.currentTarget.style.transform = "translateY(-2px)";
      }}
      onMouseLeave={e => {
        e.currentTarget.style.background = "rgba(255,255,255,0.05)";
        e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)";
        e.currentTarget.style.transform = "translateY(0)";
      }}
    >
      {/* Label row */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "6px",
          marginBottom: "12px",
        }}
      >
        <span style={{ opacity: 0.5, display: "flex", alignItems: "center" }}>{icon}</span>
        <span
          style={{
            fontSize: "10px",
            fontWeight: "600",
            color: "rgba(255,255,255,0.35)",
            textTransform: "uppercase",
            letterSpacing: "1.3px",
          }}
        >
          {label}
        </span>
      </div>

      {/* Value */}
      <div style={{ display: "flex", alignItems: "baseline", gap: "3px" }}>
        <span
          style={{
            fontFamily: "'DM Mono', monospace",
            fontSize: "30px",
            fontWeight: "300",
            color: "#fff",
            letterSpacing: "-1px",
            lineHeight: 1,
          }}
        >
          {value}
        </span>
        {unit && (
          <span
            style={{
              fontSize: "13px",
              color: "rgba(255,255,255,0.45)",
              fontWeight: "400",
            }}
          >
            {unit}
          </span>
        )}
      </div>

      {/* Sub text or custom children */}
      {children || (
        sub && (
          <p
            style={{
              fontSize: "11px",
              color: "rgba(255,255,255,0.35)",
              marginTop: "6px",
            }}
          >
            {sub}
          </p>
        )
      )}
    </div>
  );
}

function UVCard({ uvIndex, delay }) {
  const uv = getUVLevel(uvIndex);
  const pct = Math.min((uvIndex / 12) * 100, 100);

  return (
    <MetricCard
      icon={<span style={{ fontSize: "14px" }}>☀️</span>}
      label="UV Index"
      value={uvIndex}
      delay={delay}
    >
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          background: uv.bg,
          border: `1px solid ${uv.color}33`,
          borderRadius: "50px",
          padding: "3px 10px",
          marginTop: "8px",
        }}
      >
        <span style={{ fontSize: "11px", color: uv.color, fontWeight: "600" }}>
          {uv.label}
        </span>
      </div>
      <div
        style={{
          height: "3px",
          borderRadius: "2px",
          background: "rgba(255,255,255,0.08)",
          overflow: "hidden",
          marginTop: "10px",
        }}
      >
        <div
          className="uv-bar-fill"
          style={{
            width: `${pct}%`,
            height: "100%",
            borderRadius: "2px",
            background: `linear-gradient(90deg, #4ade80, #facc15, ${uv.color})`,
          }}
        />
      </div>
    </MetricCard>
  );
}

export default function MetricGrid({ weather, convertTemp, unit }) {
  const pressureStatus = weather.pressure > 1013 ? "High pressure ↑" : weather.pressure < 1000 ? "Low pressure ↓" : "Normal";
  const humidityStatus = weather.humidity > 75 ? "High humidity" : weather.humidity < 40 ? "Very dry" : "Comfortable";
  const visibilityStatus = weather.visibility >= 10 ? "Clear" : weather.visibility >= 5 ? "Moderate" : "Poor";

  return (
    <div style={{ marginBottom: "14px" }}>
      <p
        style={{
          fontSize: "10px",
          fontWeight: "600",
          color: "rgba(255,255,255,0.25)",
          textTransform: "uppercase",
          letterSpacing: "1.5px",
          marginBottom: "12px",
        }}
      >
        Conditions
      </p>

      {/* Top row: 4 metric cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "10px",
          marginBottom: "10px",
        }}
      >
        <MetricCard
          icon={<Droplets size={14} />}
          label="Humidity"
          value={weather.humidity}
          unit="%"
          sub={humidityStatus}
          delay={0}
        />
        <MetricCard
          icon={<Wind size={14} />}
          label="Wind"
          value={weather.windSpeed}
          unit="km/h"
          delay={1}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "6px", marginTop: "6px" }}>
            <Compass size={11} style={{ color: "rgba(255,255,255,0.35)" }} />
            <span style={{ fontSize: "11px", color: "rgba(255,255,255,0.35)" }}>
              {weather.windDir}
            </span>
          </div>
        </MetricCard>

        <UVCard uvIndex={weather.uvIndex} delay={2} />

        <MetricCard
          icon={<Eye size={14} />}
          label="Visibility"
          value={weather.visibility}
          unit="km"
          sub={visibilityStatus}
          delay={3}
        />
      </div>

      {/* Bottom row: 3 cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          gap: "10px",
        }}
      >
        <MetricCard
          icon={<Gauge size={14} />}
          label="Pressure"
          value={weather.pressure}
          unit=" hPa"
          sub={pressureStatus}
          delay={4}
        />
        <MetricCard
          icon={<Thermometer size={14} />}
          label="Dew Point"
          value={convertTemp(weather.dewPoint)}
          unit={`°${unit}`}
          sub="Moisture level"
          delay={5}
        />
        <MetricCard
          icon={<span style={{ fontSize: "14px" }}>🍃</span>}
          label="Air Quality"
          value="Good"
          unit=""
          delay={5}
        >
          <div style={{ marginTop: "6px" }}>
            <span
              style={{
                fontSize: "11px",
                color: "rgba(74, 222, 128, 0.8)",
                background: "rgba(74, 222, 128, 0.1)",
                border: "1px solid rgba(74, 222, 128, 0.2)",
                borderRadius: "50px",
                padding: "2px 10px",
              }}
            >
              AQI 42
            </span>
          </div>
        </MetricCard>
      </div>
    </div>
  );
}