import React from "react";

function EmotionSelector({ emotion, setEmotion }) {
  return (
    <div style={{ marginBottom: "20px" }}>
      <label>Select Emotion</label>
      <br />
      <select
        value={emotion}
        onChange={(e) => setEmotion(e.target.value)}
        style={{ marginTop: "6px", padding: "6px", borderRadius: "6px" }}
      >
        <option>Calm</option>
        <option>Energetic</option>
        <option>Luxury</option>
        <option>Nature</option>
        <option>Dark</option>
      </select>
    </div>
  );
}

export default EmotionSelector;