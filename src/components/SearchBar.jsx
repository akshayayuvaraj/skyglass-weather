// src/components/SearchBar.jsx
import React, { useState } from "react";
import { Search, Locate, Loader2 } from "lucide-react";

export default function SearchBar({ onSearch, onLocate, loading }) {
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) onSearch(query);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      if (query.trim()) onSearch(query);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        display: "flex",
        alignItems: "center",
        gap: "10px",
        padding: "10px 16px",
        borderRadius: "50px",
        background: focused ? "rgba(255,255,255,0.1)" : "rgba(255,255,255,0.06)",
        border: `1px solid ${focused ? "rgba(255,255,255,0.25)" : "rgba(255,255,255,0.1)"}`,
        boxShadow: focused ? "0 0 0 3px rgba(255,255,255,0.05)" : "none",
        transition: "all 0.3s ease",
      }}
    >
      <Search
        size={16}
        style={{ color: "rgba(255,255,255,0.4)", flexShrink: 0 }}
      />

      <input
        type="text"
        value={query}
        onChange={e => setQuery(e.target.value)}
        onKeyDown={handleKeyDown}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        placeholder="Search city — London, Tokyo, Mumbai..."
        style={{
          background: "none",
          border: "none",
          outline: "none",
          color: "#fff",
          fontFamily: "'DM Sans', sans-serif",
          fontSize: "14px",
          fontWeight: "400",
          flex: 1,
          minWidth: 0,
        }}
      />

      {/* Geolocation button */}
      <button
        type="button"
        onClick={onLocate}
        disabled={loading}
        title="Detect my location"
        style={{
          background: "none",
          border: "none",
          cursor: loading ? "not-allowed" : "pointer",
          padding: "4px",
          display: "flex",
          alignItems: "center",
          color: "rgba(255,255,255,0.4)",
          transition: "color 0.2s",
          flexShrink: 0,
        }}
        onMouseEnter={e => e.currentTarget.style.color = "rgba(255,255,255,0.8)"}
        onMouseLeave={e => e.currentTarget.style.color = "rgba(255,255,255,0.4)"}
      >
        <Locate size={15} />
      </button>

      {/* Search / Loading button */}
      <button
        type="submit"
        disabled={loading || !query.trim()}
        style={{
          background: "rgba(255,255,255,0.12)",
          border: "1px solid rgba(255,255,255,0.15)",
          borderRadius: "50px",
          padding: "6px 16px",
          color: "#fff",
          fontFamily: "'DM Sans', sans-serif",
          fontSize: "13px",
          fontWeight: "500",
          cursor: loading || !query.trim() ? "not-allowed" : "pointer",
          opacity: loading || !query.trim() ? 0.5 : 1,
          transition: "all 0.2s ease",
          display: "flex",
          alignItems: "center",
          gap: "6px",
          whiteSpace: "nowrap",
          flexShrink: 0,
        }}
        onMouseEnter={e => {
          if (!loading && query.trim()) e.currentTarget.style.background = "rgba(255,255,255,0.22)";
        }}
        onMouseLeave={e => e.currentTarget.style.background = "rgba(255,255,255,0.12)"}
      >
        {loading ? (
          <>
            <Loader2 size={13} style={{ animation: "spin 0.8s linear infinite" }} />
            Loading
          </>
        ) : (
          "Search"
        )}
      </button>
    </form>
  );
}