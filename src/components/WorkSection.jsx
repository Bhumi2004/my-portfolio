
import { useEffect, useState } from "react";
import "./WorkSection.css";
import "./VisualDesign.css";

import VisualDesign from "./VisualDesign";
import MotionDesign from "./MotionDesign";
import CreativeEditing from "./CreativeEditing";
import UIUXDesign from "./UIUXDesign";
import WebsiteDevelopment from "./WebsiteDevelopment";

const categories = [
  {
    id: "visual",
    number: "01",
    title: "Visual Design",
    description: "Carousels, posters & brand creatives",
    Component: VisualDesign,
    symbol: "Aa✳",
  },
  {
    id: "motion",
    number: "02",
    title: "Motion Design",
    description: "Animation & motion graphics",
    Component: MotionDesign,
    symbol: "↗",
  },
  {
    id: "editing",
    number: "03",
    title: "Creative Editing",
    description: "Reels, storytelling & visual edits",
    Component: CreativeEditing,
    symbol: "▶",
  },
  // Uncomment when these sections are ready:
  // {
  //   id: "uiux",
  //   number: "04",
  //   title: "UI/UX Design",
  //   description: "Interfaces & user experiences",
  //   Component: UIUXDesign,
  //   symbol: "◫",
  // },
  // {
  //   id: "web",
  //   number: "05",
  //   title: "Website Development",
  //   description: "Websites & digital experiences",
  //   Component: WebsiteDevelopment,
  //   symbol: "</>",
  // },
];

export default function WorkSection() {
  const [activeCategory, setActiveCategory] = useState(null);

  const selected = categories.find(
    (item) => item.id === activeCategory
  );

  const SelectedComponent = selected?.Component;

  // Close modal using Escape key and prevent background scrolling.
  useEffect(() => {
    if (!selected) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setActiveCategory(null);
      }
    };

    document.addEventListener("keydown", handleEscape);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = previousOverflow;
    };
  }, [selected]);

  return (
    <section className="work-section" id="work">

      <p className="section-kicker">
        01 / SELECTED CREATIONS
      </p>

      <h2>
        A little bit of <span>everything.</span>
      </h2>

      <p className="section-desc">
        Three creative worlds. Countless ways to bring ideas to life.
      </p>

      <div className="creative-grid">

        {categories.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`creative-card creative-${item.id}`}
            onClick={() => setActiveCategory(item.id)}
            aria-label={`Explore ${item.title}`}
          >
            <span className="creative-number">
              {item.number} /
            </span>

            <div className="creative-symbol">
              {item.symbol}
            </div>

            <h3>{item.title}</h3>

            <p>{item.description}</p>

            <span className="creative-open">
              EXPLORE WORK ↗
            </span>
          </button>
        ))}

      </div>

      {selected && SelectedComponent && (
        <div
          className="work-overlay"
          onClick={() => setActiveCategory(null)}
        >
          <div
            className="work-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="work-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="work-close"
              onClick={() => setActiveCategory(null)}
              aria-label="Close project collection"
            >
              ×
            </button>

            <p className="section-kicker">
              {selected.number} / EXPLORE THE COLLECTION
            </p>

            <h2 id="work-modal-title">
              {selected.title}
            </h2>

            <SelectedComponent />

          </div>
        </div>
      )}

    </section>
  );
}
