
import { useState } from "react";

const branches = {
  "App Design": ["/projects/uiux-1.jpg"],
  "Figma Projects": ["/projects/green-link.jpg"],
};

export default function UIUXDesign() {
  const [branch, setBranch] = useState("App Design");
  const image = branches[branch][0];

  return (
    <>
      <div className="branch-area">
        <div className="branch-root">UI/UX Design</div>
        <div className="branch-trunk" />
        <div className="branch-list">
          {Object.keys(branches).map((name) => (
            <button
              key={name}
              className={`branch-button ${branch === name ? "branch-active" : ""}`}
              onClick={() => setBranch(name)}
            >
              {name}
            </button>
          ))}
        </div>
      </div>
      <div className="preview-media">
        <img src={image} alt={branch} />
      </div>
    </>
  );
}
