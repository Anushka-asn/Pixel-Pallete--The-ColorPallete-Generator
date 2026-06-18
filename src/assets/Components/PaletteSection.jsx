import React from "react";
import ColorCard from "./ColorCard";

function PaletteSection({ palette }) {
  return (
    <div className="paletteSection">
      <h4>Base Color: {palette.base}</h4>
      <ColorCard color={palette.base} label="Base" />
      <ColorCard color={palette.complementary} label="Complementary" />
      <ColorCard color={palette.lighter} label="Lighter" />
      <ColorCard color={palette.darker} label="Darker" />
    </div>
  );
}

export default PaletteSection;