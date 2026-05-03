// src/components/ForecastCard.jsx
import React from "react";

function DayCard({ day, icon, high, low, desc, convertTemp, unit, index }) {
  const hi = convertTemp(high);
  const lo = convertTemp(low);
  const isToday = index === 0;

  return (
    <div
      className={`stagger-${Math.min(index + 4, 7)}`}
      style={{
        padding: "16px 10px",
        borderRadius: "16px",
        background: isToday
          ? "rgba(255,255,255,0.1)"
          : "rgba(255,255,255,0.04)",
        border: `1px solid ${isToday ? "rgba(255,255,255,0.2)" : "rgba(255,255,255,0.07)"}`,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "8px",
        cursor: "default",
        transition: "all 0.3s ease",
        position: "relative",
      }}
      onMouseEnter={e => {
        e.currentTarget.style.background = "rgba(255,255,255,0.1)";
        e.currentTarget.style.borderColor = "rgba(255,255,255,0.18)";
        e.currentTarget.style.transform = "translateY(-4px)";
      }}
      onMouseLeave={e => {
        e.currentTarget.style.background = isToday
          ? "rgba(255,255,255,0.1)"
          : "rgba(255,255,255,0.04)";
        e.currentTarget.style.borderColor = isToday
          ? "rgba(255,255,255,0.2)"
          : "rgba(255,255,255,0.07)";
        e.currentTarget.style.transform = "translateY(0)";
      }}
    >
      {isToday && (
        <div
          style={{
            position: "absolute",
            top: "-1px",
            left: "50%",
            transform: "translateX(-50%)",
            background: "rgba(255,255,255,0.25)",
            borderRadius: "0 0 6px 6px",
            padding: "1px 8px",
            fontSize: "8px",
            fontWeight: "700",
            letterSpacing: "1px",
            color: "rgba(255,255,255,0.7)",
            textTransform: "uppercase",
          }}
        >
          Today
        </div>
      )}

      {/* Day label */}
      <span
        style={{
          fontSize: "10px",
          fontWeight: "700",
          color: "rgba(255,255,255,0.45)",
          textTransform: "uppercase",
          letterSpacing: "1px",
        }}
      >
        {day}
      </span>

      {/* Weather icon */}
      <span
        style={{
          fontSize: "30px",
          lineHeight: 1,
          filter: "drop-shadow(0 4px 12px rgba(0,0,0,0.3))",
        }}
      >
        {icon}
      </span>

      {/* High temp */}
      <span
        style={{
          fontSize: "17px",
          fontWeight: "500",
          color: "#fff",
          letterSpacing: "-0.5px",
        }}
      >
        {hi}°
      </span>

      {/* Low temp */}
      <span
        style={{
          fontSize: "13px",
          fontWeight: "400",
          color: "rgba(255,255,255,0.38)",
        }}
      >
        {lo}°
      </span>

      {/* Description */}
      <span
        style={{
          fontSize: "9px",
          color: "rgba(255,255,255,0.3)",
          textAlign: "center",
          textTransform: "capitalize",
          lineHeight: 1.3,
          fontWeight: "500",
          letterSpacing: "0.3px",
        }}
      >
        {desc}
      </span>
    </div>
  );
}

export default function ForecastCard({ forecast, convertTemp, unit }) {
  return (
    <div
      className="glass stagger-5"
      style={{ padding: "22px 24px", borderRadius: "20px", marginBottom: "14px" }}
    >
      <p
        style={{
          fontSize: "10px",
          fontWeight: "600",
          color: "rgba(255,255,255,0.25)",
          textTransform: "uppercase",
          letterSpacing: "1.5px",
          marginBottom: "16px",
        }}
      >
        5-Day Forecast
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(5, 1fr)",
          gap: "10px",
        }}
      >
        {forecast.map((f, i) => (
          <DayCard
            key={i}
            {...f}
            index={i}
            convertTemp={convertTemp}
            unit={unit}
          />
        ))}
      </div>
    </div>
  );
}