import React from "react";

function ColorCard({ color, label }) {
  return (
    <div
      className="colorCard"
      style={{ backgroundColor: color }}
    >
      <span>{label}</span>
      <small>{color}</small>
    </div>
  );
}

export default ColorCard;