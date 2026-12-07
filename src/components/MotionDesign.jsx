
import { useState } from "react";
import "./MotionDesign.css";

const branches = {
  Animations: [
    {
      title: "Motion Animation(AI) 1",
      category: "Motion Graphics",
      videos: ["/projects/motion-1.mp4"],
    },
    {
      title: "Motion Animation(AI) 2",
      category: "Motion Graphics- story telling",
      videos: ["/projects/motion-2.mp4"],
    },
      {
      title: "Motion Animation(AI) 3",
      category: "Motion Graphics",
      videos: ["/projects/motion-3.mp4"],
    },
    {
      title: "Motion Animation(AI) 4",
      category: "Motion Graphics- Logo Animation",
      videos: ["/projects/motion-4.mp4"],
    },
     {
      title: "Motion Animation(AI) 5",
      category: "Motion Graphics",
      videos: ["/projects/motion-5.mp4"],
    },
  ],

  "After Effects": [
    {
      title: "After Effects Project 1",
      category: "Adobe After Effects",
      videos: ["/projects/ae-1.mp4"],
    },
    {
      title: "After Effects Project 2",
      category: "Adobe After Effects",
      videos: ["/projects/ae-2.mp4"],
    },
    {
      title: "After Effects Project 2",
      category: "Adobe After Effects",
      videos: ["/projects/ae-3.mp4"],
    },
  ],
};

export default function MotionDesign() {
  const [branch, setBranch] = useState("Animations");
  const [selectedProject, setSelectedProject] = useState(0);

  const projects = branches[branch];
  const project = projects[selectedProject];
  const video = project.videos[0];

  function changeBranch(name) {
    setBranch(name);
    setSelectedProject(0);
  }

  return (
    <div className="motion-design-content">

      {/* Main category selector */}
      <div className="branch-area">
        <div className="branch-root">Motion Design</div>
        <div className="branch-trunk" />

        <div className="branch-list">
          {Object.keys(branches).map((name) => (
            <button
              key={name}
              className={`branch-button ${
                branch === name ? "active" : ""
              }`}
              onClick={() => changeBranch(name)}
            >
              {name}
            </button>
          ))}
        </div>
      </div>

      {/* Project heading */}
      <div className="carousel-heading">
        <div>
          <p className="carousel-eyebrow">
            MY CREATIVE PORTFOLIO
          </p>

          <h3>
            My <span>{branch}</span>
          </h3>

          <p className="carousel-subtitle">
            Select a project to explore my motion work.
          </p>
        </div>

        <span className="carousel-count">
          {String(selectedProject + 1).padStart(2, "0")} /{" "}
          {String(projects.length).padStart(2, "0")}
        </span>
      </div>

      {/* Project selection */}
      <div className="carousel-project-grid">
        {projects.map((item, index) => (
          <button
            key={`${branch}-${index}`}
            className={`carousel-project-card ${
              selectedProject === index ? "selected" : ""
            }`}
            onClick={() => setSelectedProject(index)}
          >
            <div className="carousel-thumbnail motion-thumbnail">

              <video
                src={item.videos[0]}
                muted
                playsInline
                preload="metadata"
              />

              <span className="thumbnail-number">
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>

            <div className="carousel-card-info">
              <h4>{item.title}</h4>
              <p>{item.category}</p>
            </div>
          </button>
        ))}
      </div>

      {/* Featured video preview */}
      <div className="carousel-featured">

        <div className="featured-topline">
          <span>PROJECT PREVIEW</span>
          <span>{project.category}</span>
        </div>

        <div className="featured-caption">
          <div>
            <p>SELECTED PROJECT</p>
            <h3>{project.title}</h3>
          </div>
        </div>

        <div className="preview-media motion-featured-video">
          <video
            key={video}
            src={video}
            controls
            playsInline
            preload="metadata"
          />
        </div>

      </div>
    </div>
  );
}
