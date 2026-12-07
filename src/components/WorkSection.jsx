
import { useState } from "react";
import "./WorkSection.css";
import "./VisualDesign.css";

import VisualDesign from "./VisualDesign";
import MotionDesign from "./MotionDesign";
import CreativeEditing from "./CreativeEditing";
import UIUXDesign from "./UIUXDesign";
import WebsiteDevelopment from "./WebsiteDevelopment";

const categories = [
  { id: "visual", number: "01", title: "Visual Design", description: "Carousels, posters & brand creatives", Component: VisualDesign },
  { id: "motion", number: "02", title: "Motion Design", description: "Animation & motion graphics", Component: MotionDesign },
  { id: "editing", number: "03", title: "Creative Editing", description: "Reels, storytelling & visual edits", Component: CreativeEditing },
  // { id: "uiux", number: "04", title: "UI/UX Design", description: "Interfaces & user experiences", Component: UIUXDesign },
  // { id: "web", number: "05", title: "Website Development", description: "Websites & digital experiences", Component: WebsiteDevelopment },
];

export default function WorkSection() {
  const [activeCategory, setActiveCategory] = useState(null);
  const selected = categories.find((item) => item.id === activeCategory);
  const SelectedComponent = selected?.Component;

  return (
    <section className="work-section" id="work">
      <p className="section-kicker">01 / SELECTED CREATIONS</p>
      <h2>A little bit of <span>everything.</span></h2>
      <p className="section-desc">
        Five creative worlds. Countless ways to bring ideas to life.
      </p>

      <div className="creative-grid">
        {categories.map((item) => (
          <button
            key={item.id}
            className={`creative-card creative-${item.id}`}
            onClick={() => setActiveCategory(item.id)}
          >
            <span className="creative-number">{item.number} /</span>
            <div className="creative-symbol">
              {{
                visual: "Aa✳",
                motion: "↗",
                editing: "▶",
                uiux: "◫",
                web: "</>",
              }[item.id]}
            </div>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            <span className="creative-open">EXPLORE WORK ↗</span>
          </button>
        ))}
      </div>

      {selected && (
        <div className="work-overlay" onClick={() => setActiveCategory(null)}>
          <div
            className="work-modal"
            role="dialog"
            aria-modal="true"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="work-close"
              onClick={() => setActiveCategory(null)}
              aria-label="Close"
            >
              ×
            </button>

            <p className="section-kicker">
              {selected.number} / EXPLORE THE COLLECTION
            </p>
            <h2>{selected.title}</h2>

            <SelectedComponent />
          </div>
        </div>
      )}
    </section>
  );
}
