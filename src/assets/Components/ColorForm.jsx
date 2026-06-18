import React from "react";

function ColorForm({ baseColors, addColor, updateColor, generatePalette }) {
  return (
    <div>
      {baseColors.map((color, index) => (
        <input
          key={index}
          type="color"
          value={color}
          onChange={(e) => updateColor(index, e.target.value)}
        />
      ))}

      <div>
        <button onClick={addColor}>Add Color</button>
        <button onClick={generatePalette}>Generate</button>
      </div>
    </div>
  );
}

export default ColorForm;