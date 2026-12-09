
import { useState } from "react";
import "./VisualDesign.css";

const branches = {
  Carousels: [
    {
      title: "HOH Carousel",
      category: "Product",
      slides: [
        "/projects/carousel-1-slide-1.png",
        "/projects/carousel-1-slide-2.png",
        "/projects/carousel-1-slide-3.png",
        "/projects/carousel-1-slide-4.png",
        "/projects/carousel-1-slide-5.png",
        "/projects/carousel-1-slide-6.png",
      ],
    },
    {
      title: "HOH Carousel",
      category: "Product",
      slides: [
        "/projects/carousel-2-slide-1.png",
        "/projects/carousel-2-slide-2.png",
        "/projects/carousel-2-slide-3.png",
         "/projects/carousel-2-slide-4.png", 
         "/projects/carousel-2-slide-5.png",
          "/projects/carousel-2-slide-6.png",
      ],
    },
    {
      title: "Theme Based Carousels",
      category: "Social Media",
      slides: [
        "/projects/carousel-3-slide-1.png",
        "/projects/carousel-3-slide-2.png",
        "/projects/carousel-3-slide-3.png",
         "/projects/carousel-3-slide-4.png",
          "/projects/carousel-3-slide-5.png",
      ],
    },
    {
      title: "Luxury Villa",
      category: "Travel",
      slides: [
        "/projects/carousel-4-slide-1.png",
        "/projects/carousel-4-slide-2.png",
        "/projects/carousel-4-slide-3.png",
         "/projects/carousel-4-slide-4.png",
          "/projects/carousel-4-slide-5.png",
      ],
    },
    {
      title: "HOH Carousel",
      category: "Product",
      slides: [
        "/projects/carousel-5-slide-1.png",
        "/projects/carousel-5-slide-2.png",
        "/projects/carousel-5-slide-3.png",
      ],
    },
  ],

  Posters: [
    {
      title: "Poster 1 ",
      category: "Graphic Design- Map of Jawai",
      slides: ["/projects/poster-1.png"],
    },
    {
      title: "Poster 2",
      category: "Graphic Design- Road Map",
      slides: ["/projects/poster-2.png"],
    },
    {
      title: "Poster 3",
      category: "Creative Poster - Retro theme",
      slides: ["/projects/poster-3.png"],
    },
    {
      title: "Poster 4",
      category: "Graphic Design",
      slides: ["/projects/poster-4.png"],
    },
    {
      title: "Poster 5",
      category: "Graphic Design - Product",
      slides: ["/projects/poster-5.png"],
    },
    {
      title: "Poster 6",
      category: "Graphic Design - Creative",
      slides: ["/projects/poster-6.png"],
    },
  ],

  Illustrator: [
    {
      title: "Illustrtion - 1",
      category: "Adobe Illustrator",
      slides: ["/projects/branding-1.png"],
    },
    {
      title: "Illustrtion - 2",
      category: "Adobe Illustrator",
      slides: ["/projects/branding-2.png"],
    },
    {
      title: "Illustrtion - 3",
      category: "Adobe Illustrator",
      slides: ["/projects/branding-3.png"],
    },
    {
      title: "Illustrtion - 4",
      category: "Adobe Illustrator",
      slides: ["/projects/branding-4.png"],
    },
    {
      title: "Illustrtion - 5",
      category: "Adobe Illustrator",
      slides: ["/projects/branding-5.png"],
    },
     {
      title: "Illustrtion - 6",
      category: "Adobe Illustrator",
      slides: ["/projects/branding-6.png"],
    },
  ],
};

export default function VisualDesign() {
  const [branch, setBranch] = useState("Carousels");
  const [selectedProject, setSelectedProject] = useState(0);
  const [selectedSlide, setSelectedSlide] = useState(0);

  const projects = branches[branch];
  const project = projects[selectedProject];
  const slideCount = project.slides.length;

  function changeProject(index) {
    setSelectedProject(index);
    setSelectedSlide(0);
  }

  function changeBranch(name) {
    setBranch(name);
    setSelectedProject(0);
    setSelectedSlide(0);
  }

  function previousSlide() {
    setSelectedSlide((current) =>
      current === 0 ? slideCount - 1 : current - 1
    );
  }

  function nextSlide() {
    setSelectedSlide((current) =>
      current === slideCount - 1 ? 0 : current + 1
    );
  }

  return (
    <div className="visual-design-content">
      {/* Main category selector */}
      <div className="branch-area">
        <div className="branch-root">Visual Design</div>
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

      {/* Project selection */}
      <div className="carousel-heading">
        <div>
          <p className="carousel-eyebrow">MY CREATIVE PORTFOLIO</p>
          <h3>
            My <span>{branch}</span>
          </h3>
          <p className="carousel-subtitle">
            Select a project to explore its designs.
          </p>
        </div>

        <span className="carousel-count">
          {String(selectedProject + 1).padStart(2, "0")} /{" "}
          {String(projects.length).padStart(2, "0")}
        </span>
      </div>

      <div className="carousel-project-grid">
        {projects.map((item, index) => (
          <button
          key={`${branch}-${index}`}
           className="carousel-project-card"
            onClick={() => changeProject(index)}
          >
            <div className="carousel-thumbnail">
              <img
                src={item.slides[0]}
                alt={`${item.title} cover`}
                loading="lazy"
              />

              {branch === "Carousels" && (
                <span className="slide-count-badge">
                  {item.slides.length} slides
                </span>
              )}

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

      {/* Selected project viewer */}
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

          <span className="slide-counter">
            {String(selectedSlide + 1).padStart(2, "0")} /{" "}
            {String(slideCount).padStart(2, "0")}
          </span>
        </div>

        <div className="featured-image">
          <img
            key={project.slides[selectedSlide]}
            src={project.slides[selectedSlide]}
            alt={`${project.title} slide ${selectedSlide + 1}`}
          />
        </div>

        {/* Previous and next controls */}
        {slideCount > 1 && (
          <div className="slide-navigation">
            <button
              className="slide-nav-button"
              onClick={previousSlide}
              aria-label="Previous slide"
            >
              ← Previous
            </button>

            <span>
              Slide {selectedSlide + 1} of {slideCount}
            </span>

            <button
              className="slide-nav-button"
              onClick={nextSlide}
              aria-label="Next slide"
            >
              Next →
            </button>
          </div>
        )}

        {/* Clickable slide thumbnails */}
        {slideCount > 1 && (
          <div className="slide-thumbnails">
            {project.slides.map((src, index) => (
              <button
                key={src}
                className={`slide-thumbnail ${
                  selectedSlide === index ? "active" : ""
                }`}
                onClick={() => setSelectedSlide(index)}
                aria-label={`View slide ${index + 1}`}
              >
                <img
                  src={src}
                  alt={`Slide ${index + 1}`}
                  loading="lazy"
                />
                <span>{String(index + 1).padStart(2, "0")}</span>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
