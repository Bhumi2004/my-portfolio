
import { useState } from "react";
import "./CreativeEditing.css";

const projects = [
  {
    title: "Creative Edit 1",
    category: "Creative Video Editing",
    videos: ["/projects/edit-1.mp4"],
  },
  {
    title: "Creative Edit 2",
    category: "Creative Video Editing",
    videos: ["/projects/edit-2.mp4"],
  }, {
    title: "Creative Edit 3",
    category: "Creative Video Editing",
    videos: ["/projects/edit-3.mp4"],
  },
   {
    title: "Creative Edit 4",
    category: "Creative Video Editing",
    videos: ["/projects/edit-4.mp4"],
  },
   {
    title: "Creative Edit 5",
    category: "Creative Video Editing",
    videos: ["/projects/edit-5.mp4"],
  },
  {
    title: "Creative Edit 6",
    category: "Creative Video Editing",
    videos: ["/projects/edit-6.mp4"],
  }, {
    title: "Creative Edit 7",
    category: "Creative Video Editing",
    videos: ["/projects/edit-7.mp4"],
  },
  {
    title: "Creative Edit 8",
    category: "Creative Video Editing",
    videos: ["/projects/edit-8.mp4"],
  },
];

export default function CreativeEditing() {
  const [selectedProject, setSelectedProject] = useState(0);

  const project = projects[selectedProject];
  const video = project.videos[0];

  return (
    <div className="creative-editing-content">

      {/* Main category */}
      <div className="branch-area">
        <div className="branch-root">Creative Editing</div>
        <div className="branch-trunk" />

        <div className="branch-list">
          <button className="branch-button active">
            Creative Edit
          </button>
        </div>
      </div>

      {/* Project heading */}
      <div className="carousel-heading">
        <div>
          <p className="carousel-eyebrow">
            MY CREATIVE PORTFOLIO
          </p>

          <h3>
            My <span>Creative Edits</span>
          </h3>

          <p className="carousel-subtitle">
            Select a project to explore my video edits.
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
            key={index}
            className={`carousel-project-card ${
              selectedProject === index ? "selected" : ""
            }`}
            onClick={() => setSelectedProject(index)}
          >
            <div className="carousel-thumbnail editing-thumbnail">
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

      {/* Selected video preview */}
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

        <div className="preview-media editing-featured-video">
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
