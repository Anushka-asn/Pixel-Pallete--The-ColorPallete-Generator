import React, { useState } from "react";
import ColorForm from "./assets/Components/ColorForm";
import EmotionSelector from "./assets/Components/EmotionSelector";
import UsagePreview from "./assets/Components/UsagePreview";
import "./App.css";

function App() {

  const [baseColors, setBaseColors] = useState(["#b88b7a"]);
  const [emotion, setEmotion] = useState("Nature");
  const [palettes, setPalettes] = useState([]);
  const [showPreview, setShowPreview] = useState(false);
  const [generated, setGenerated] = useState(false);

  const addColor = () => {
    setBaseColors([...baseColors, "#000000"]);
  };

  const updateColor = (index, value) => {
    const updated = [...baseColors];
    updated[index] = value;
    setBaseColors(updated);
  };

  /* SIMPLE COLOR ADJUST FUNCTION */

  const adjustColor = (hex, amount) => {

    let col = hex.replace("#", "");
    let num = parseInt(col, 16);

    let r = (num >> 16) + amount;
    let g = ((num >> 8) & 0x00ff) + amount;
    let b = (num & 0x0000ff) + amount;

    r = Math.max(Math.min(255, r), 0);
    g = Math.max(Math.min(255, g), 0);
    b = Math.max(Math.min(255, b), 0);

    return (
      "#" +
      (r << 16 | g << 8 | b)
        .toString(16)
        .padStart(6, "0")
    );
  };

  /* GENERATE PALETTE */

  const generatePalette = () => {

    const result = baseColors.map((color) => {

      let lighter = adjustColor(color, 40);
      let darker = adjustColor(color, -40);
      let complementary = adjustColor(color, 80);

      /* EMOTION EFFECT */

      if (emotion === "Calm") {
        lighter = adjustColor(color, 60);
      }

      if (emotion === "Energetic") {
        complementary = adjustColor(color, 120);
      }

      if (emotion === "Luxury") {
        darker = adjustColor(color, -70);
      }

      if (emotion === "Nature") {
        complementary = "#6b8e23";
      }

      if (emotion === "Dark") {
        darker = adjustColor(color, -120);
      }

      return {
        base: color,
        complementary: complementary,
        lighter: lighter,
        darker: darker
      };

    });

    setPalettes(result);
    setGenerated(true);
    setShowPreview(false);

  };

  const saveTheme = (palette) => {

    localStorage.setItem(
      "savedTheme",
      JSON.stringify(palette)
    );

    alert("Theme Saved Successfully!");

  };

  return (

    <div className="app">

      <div className="leftPanel">

        <h2>Color Emotion Studio</h2>

        <EmotionSelector
          emotion={emotion}
          setEmotion={setEmotion}
        />

        <ColorForm
          baseColors={baseColors}
          addColor={addColor}
          updateColor={updateColor}
          generatePalette={generatePalette}
        />

        {generated && (

          <div className="previewSection">

            <p className="generatedMsg">
              Color palette template generated
            </p>

            <button
              className="previewBtn"
              onClick={() => setShowPreview(true)}
            >
              Click to Preview
            </button>

          </div>

        )}

      </div>

      <div className="rightPanel">

        {!showPreview ? (

          <div className="emptyState">

            <h1>Gorgeous</h1>

            <h3>
              Website Templates to match your favorite colors
            </h3>

          </div>

        ) : (

          palettes.map((item, index) => (

            <UsagePreview
              key={index}
              palette={item}
              onSelectTheme={saveTheme}
            />

          ))

        )}

      </div>

    </div>

  );

}

export default App;