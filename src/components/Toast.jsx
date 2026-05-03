// src/components/Toast.jsx
import React, { useEffect, useState } from "react";
import { CheckCircle2, XCircle, X } from "lucide-react";

export default function Toast({ message, type = "error", onClose }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // mount → animate in
    requestAnimationFrame(() => setVisible(true));

    const timer = setTimeout(() => {
      setVisible(false);
      setTimeout(onClose, 300);
    }, 3000);

    return () => clearTimeout(timer);
  }, [onClose]);

  const isSuccess = type === "success";

  return (
    <div
      style={{
        position: "fixed",
        top: "20px",
        left: "50%",
        transform: `translateX(-50%) translateY(${visible ? "0" : "-12px"})`,
        opacity: visible ? 1 : 0,
        transition: "all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)",
        zIndex: 9999,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          background: isSuccess
            ? "rgba(20, 80, 50, 0.9)"
            : "rgba(100, 20, 25, 0.9)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          border: `1px solid ${isSuccess ? "rgba(100, 200, 140, 0.3)" : "rgba(240, 100, 100, 0.3)"}`,
          borderRadius: "50px",
          padding: "10px 18px",
          boxShadow: `0 8px 32px ${isSuccess ? "rgba(0,80,40,0.4)" : "rgba(80,0,0,0.4)"}`,
          pointerEvents: "all",
          maxWidth: "480px",
        }}
      >
        {isSuccess ? (
          <CheckCircle2
            size={16}
            style={{ color: "#4ade80", flexShrink: 0 }}
          />
        ) : (
          <XCircle
            size={16}
            style={{ color: "#f87171", flexShrink: 0 }}
          />
        )}
        <span
          style={{
            color: "#fff",
            fontSize: "13px",
            fontWeight: "500",
            fontFamily: "'DM Sans', sans-serif",
          }}
        >
          {message}
        </span>
        <button
          onClick={onClose}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            color: "rgba(255,255,255,0.5)",
            padding: "2px",
            display: "flex",
            alignItems: "center",
            marginLeft: "4px",
            flexShrink: 0,
          }}
        >
          <X size={13} />
        </button>
      </div>
    </div>
  );
}