import React from "react";
import "./UsagePreview.css";

function UsagePreview({ palette, onSelectTheme }) {
  return (
    <div className="websitePreview">

      {/* Navbar */}
      <nav
        className="navBar"
        style={{ backgroundColor: palette.darker }}
      >
        <h3>Color Studio</h3>

        <div className="navLinks">
          <a href="/">Home</a>
          <a href="/">Explore</a>
          <a href="/">About</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        className="heroSection"
        style={{ backgroundColor: palette.base }}
      >
        <h1>Create Beautiful Color Themes</h1>
        <p>Generate palettes that match emotions and design styles.</p>

        <button
          className="primaryBtn"
          style={{ backgroundColor: palette.complementary }}
        >
          Generate Theme
        </button>
      </section>

      <section className="cardSection">
        <div
          className="card"
          style={{ backgroundColor: palette.lighter }}
        >
          <h4>UI Design</h4>
          <p>Beautiful color harmony for web interfaces.</p>
        </div>

        <div
          className="card"
          style={{ backgroundColor: palette.lighter }}
        >
          <h4>Branding</h4>
          <p>Perfect palette combinations for brand identity.</p>
        </div>

        <div
          className="card"
          style={{ backgroundColor: palette.lighter }}
        >
          <h4>Marketing</h4>
          <p>Attractive colors that improve engagement.</p>
        </div>
      </section>

      {/* Footer */}
      <footer
        className="footer"
        style={{ backgroundColor: palette.darker }}
      >
        © 2026 Color Emotion Studio
      </footer>

      {/* Select Theme Button */}
      <div className="themeSelect">
        <button
          className="selectThemeBtn"
          onClick={() => onSelectTheme && onSelectTheme(palette)}
        >
          Select This Theme
        </button>
      </div>

    </div>
  );
}

export default UsagePreview;