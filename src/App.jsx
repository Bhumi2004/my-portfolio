
import { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, ContactShadows, Text } from "@react-three/drei";
import "./App.css";
import WorkSection from "./components/WorkSection";


function OrbitObjects() {
  const group = useRef();

  useFrame((state, delta) => {
    if (group.current) {
      // Mouse-responsive movement
      const targetX = state.pointer.y * 0.22;
      const targetY = state.pointer.x * 0.32;

      const smooth = Math.min(1, delta * 3);

      group.current.rotation.x +=
        (targetX - group.current.rotation.x) * smooth;

      group.current.rotation.y +=
        (targetY - group.current.rotation.y) * smooth;

      // Gentle automatic rotation
      group.current.rotation.z += delta * 0.035;
    }
  });

  return (
    <group ref={group}>
      <Float speed={2} rotationIntensity={1.2} floatIntensity={1.5}>
        <mesh position={[-2.05, 1.25, 0]}>
          <icosahedronGeometry args={[0.48, 1]} />
          <meshPhysicalMaterial
            color="#ff4fb8"
            metalness={0.7}
            roughness={0.12}
            clearcoat={1}
          />
        </mesh>
      </Float>

      <Float speed={1.8} rotationIntensity={1.5} floatIntensity={1.2}>
        <mesh position={[2.05, 1.1, 0.4]}>
          <torusGeometry args={[0.42, 0.15, 24, 80]} />
          <meshPhysicalMaterial
            color="#ff9cde"
            metalness={0.65}
            roughness={0.13}
            clearcoat={1}
          />
        </mesh>
      </Float>

      <Float speed={2.5} rotationIntensity={2} floatIntensity={1.7}>
        <mesh position={[-2.2, -1.25, 0.5]}>
          <octahedronGeometry args={[0.48, 0]} />
          <meshPhysicalMaterial
            color="#e82c9e"
            metalness={0.75}
            roughness={0.15}
            clearcoat={1}
          />
        </mesh>
      </Float>

      <Float speed={1.6} rotationIntensity={1.5} floatIntensity={1.3}>
        <mesh position={[2.05, -1.15, 0]}>
          <sphereGeometry args={[0.38, 40, 40]} />
          <meshPhysicalMaterial
            color="#ffb9e9"
            metalness={0.55}
            roughness={0.08}
            clearcoat={1}
          />
        </mesh>
      </Float>

      <Float speed={1.5} rotationIntensity={1.4} floatIntensity={1}>
        <mesh position={[0, 2.05, -0.5]}>
          <torusGeometry args={[0.28, 0.09, 20, 64]} />
          <meshPhysicalMaterial
            color="#ff4fb8"
            metalness={0.6}
            roughness={0.12}
          />
        </mesh>
      </Float>
    </group>
  );
}


function Scene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 7], fov: 45 }}
      dpr={[1, 1.7]}
      gl={{ alpha: true, antialias: true }}
    >
      <ambientLight intensity={1.3} />
      <directionalLight position={[3, 4, 5]} intensity={3} />
      <pointLight position={[-4, 1, 3]} color="#ff4fb8" intensity={25} />
      <pointLight position={[4, -2, 2]} color="#a83dff" intensity={15} />

      <OrbitObjects />
      <ContactShadows
        position={[0, -2.6, -1]}
        opacity={0.2}
        scale={8}
        blur={3}
      />
    </Canvas>
  );
}

function App() {
  const [darkMode, setDarkMode] = useState(true);
  return (
    <main className={darkMode ? "dark-mode" : "light-mode"}>
      <nav className="navbar">
        <a href="#" className="logo">
  <img src="/logo.jpg" alt="Bhumi Jain Logo" />
</a>

        <div className="nav-links">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>

        <a href="#contact" className="nav-cta">
          LET'S TALK ↗
        </a>
        <button
  className="theme-toggle"
  onClick={() => setDarkMode(!darkMode)}
  aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
>
  <span>{darkMode ? "☾" : "☀"}</span>
  {darkMode ? "DARK" : "LIGHT"}
</button>
      </nav>

      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="status-dot" />
            DESIGNER · EDITOR 
          </p>

          <h1>
            I make
            <br />
            ideas <span>move.</span>
          </h1>

          <p className="intro">
            Blending design, motion and code to create digital
            experiences that feel a little different.
          </p>

          <div className="hero-actions">
            <a href="#work" className="primary-btn">
              Explore my work <span>↗</span>
            </a>
            <a href="#about" className="text-btn">
              More about me ↓
            </a>
          </div>
        </div>

        <div className="visual">
          <div className="pink-glow" />
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />

          <div className="scene">
            <Scene />
          </div>

          <div className="portrait">
            <img
              src="/portrait.jpeg"
              alt="Bhumi Jain"
              onError={(event) => {
                event.currentTarget.style.display = "none";
              }}
            />
            <span className="portrait-initials"></span>
          </div>

          <div className="floating-label label-design">
            <span>✳</span> Graphic design
          </div>
          <div className="floating-label label-motion">
            <span>↗</span> Motion graphics
          </div>
          <div className="floating-label label-code">
            <span>⌘</span> Creative code
          </div>

          <div className="sparkle sparkle-one">✳</div>
          <div className="sparkle sparkle-two">✦</div>
        </div>

        <div className="hero-bottom">
          <span>INDEPENDENT CREATIVE · UDAIPUR, INDIA</span>
          <span>SCROLL TO EXPLORE ↓</span>
        </div>
      </section>

      <WorkSection />
   
{/* TOOLS SECTION */}
<section className="skills-section" id="skills">

  <p className="section-kicker">02 / MY TOOLKIT</p>

  <h2>
    My creative <span>toolbox.</span>
  </h2>

  <p className="skills-intro">
    A few of the tools I use to turn ideas into visuals,
    motion and digital experiences.
  </p>

  <div className="toolkit-grid">

    <div className="tool-card tool-featured">
      <span className="tool-number">01 / DESIGN</span>
      <div className="tool-icon">Ai</div>
      <h3>Adobe Illustrator</h3>
      <p>Illustration & visual design</p>
      <span className="tool-arrow">↗</span>
    </div>

    <div className="tool-card">
      <span className="tool-number">02 / DESIGN</span>
      <div className="tool-icon">C</div>
      <h3>Canva</h3>
      <p>Social media & brand creatives</p>
      <span className="tool-arrow">↗</span>
    </div>

    <div className="tool-card">
      <span className="tool-number">03 / MOTION</span>
      <div className="tool-icon">Ae</div>
      <h3>After Effects</h3>
      <p>Motion graphics & animation</p>
      <span className="tool-arrow">↗</span>
    </div>

    <div className="tool-card">
      <span className="tool-number">04 / EDITING</span>
      <div className="tool-icon">▶</div>
      <h3>CapCut</h3>
      <p>Video editing & storytelling</p>
      <span className="tool-arrow">↗</span>
    </div>

    <div className="tool-card tool-ai">
      <span className="tool-number">05 / EXPLORATION</span>
      <div className="tool-icon">✳</div>
      <h3>AI Tools</h3>
      <p>Creative exploration & AI-assisted workflows</p>
      <span className="tool-arrow">↗</span>
    </div>

  </div>

  <div className="toolkit-footer">
    <span>TOOLS ARE JUST THE BEGINNING.</span>
    <span>CREATIVITY DOES THE REST. ✳</span>
  </div>

</section>


      <section className="about-section" id="about">
        <p className="section-kicker">03 / A LITTLE ABOUT ME</p>
        <h2>
          Tech brain.
          <br />
          <span>Creative soul.</span>
        </h2>
        <p>
          I'm Bhumi, a designer and editor with a computer science
          background. I love bringing together visuals, storytelling
          and technology to make ideas feel alive.
        </p>
      </section>

     
{/* EXPERIENCE ROADMAP */}
<section className="experience-section" id="experience">

  <p className="section-kicker">04 / MY JOURNEY</p>

  <h2>
    The journey <span>so far.</span>
  </h2>

  <p className="experience-intro">
    Every experience has been a step towards becoming a better creative.
  </p>

  <div className="experience-timeline">

    {/* CURRENT EXPERIENCE */}
    <article className="timeline-item">
      <div className="timeline-side">
        <span className="timeline-date">MAY 2026 — PRESENT</span>
        <span className="timeline-dot current-dot"></span>
      </div>

      <div className="timeline-content">
        <div className="timeline-card-top">
          <span className="timeline-index">01 / CURRENT</span>
          <span className="current-tag">Currently working</span>
        </div>

        <h3>ORU</h3>
        <h4>Video Editor & Graphic Designer</h4>

        <p>
          Creating visual content, social media designs and video edits
          while working on branding and digital experiences.
        </p>

        <div className="timeline-tags">
          <span>Graphic Design</span>
          <span>Video Editing</span>
          <span>Branding</span>
        </div>
      </div>
    </article>

    {/* PREVIOUS EXPERIENCE */}
    <article className="timeline-item">
      <div className="timeline-side">
        <span className="timeline-date">MAR 2026 — APR 2026</span>
        <span className="timeline-dot"></span>
      </div>

      <div className="timeline-content">
        <div className="timeline-card-top">
          <span className="timeline-index">02 / BEGINNING</span>
        </div>

        <h3>Truvixo</h3>
        <h4>Video Editor Intern</h4>

        <p>
          Worked on video editing and visual storytelling
          for digital content.
        </p>

        <div className="timeline-tags">
          <span>Video Editing</span>
          <span>Visual Storytelling</span>
        </div>
      </div>
    </article>

    {/* FUTURE MILESTONE */}
    <article className="timeline-item future-item">
      <div className="timeline-side">
        <span className="timeline-date">WHAT'S NEXT?</span>
        <span className="timeline-dot future-dot"></span>
      </div>

      <div className="timeline-content future-content">
        <span className="timeline-index">03 / THE ROAD AHEAD</span>
        <h3>More to <span>create.</span></h3>
        <p>
          Exploring new ideas, building meaningful digital experiences
          and growing with every project.
        </p>
      </div>
    </article>

  </div>
</section>


     
<footer id="contact">
  <p className="section-kicker">05 / HAVE SOMETHING IN MIND?</p>

  <h2>
    Let's make
    <br />
    something <span>cool.</span>
  </h2>

  <p className="contact-intro">
    Have a project, collaboration or opportunity in mind?
    I'd love to hear from you.
  </p>

  <div className="contact-options">

    <a
      href="mailto:bhumijain127@gmail.com"
      className="contact-card"
    >
      <span>✉</span>
      <div>
        <small>DROP ME AN EMAIL</small>
        <h3>Let's talk ↗</h3>
      </div>
    </a>

    <a
      href="https://www.instagram.com/dolphin.6331077?jplx=aGY3ZHdocm5rY2Y3"
      target="_blank"
      rel="noreferrer"
      className="contact-card"
    >
      <span>◎</span>
      <div>
        <small>FIND ME ON INSTAGRAM</small>
        <h3>kook ↗</h3>
      </div>
    </a>

    <a
      href="https://www.linkedin.com/in/bhumi-jain-ab1168253/"
      target="_blank"
      rel="noreferrer"
      className="contact-card"
    >
      <span>in</span>
      <div>
        <small>LET'S CONNECT</small>
        <h3>LinkedIn ↗</h3>
      </div>
    </a>

    <a
      href="https://wa.me/6376930806"
      target="_blank"
      rel="noreferrer"
      className="contact-card"
    >
      <span>☏</span>
      <div>
        <small>QUICK CHAT</small>
        <h3>WhatsApp ↗</h3>
      </div>
    </a>

  </div>

  <div className="footer-bottom">
    <span>© 2026 BHUMI JAIN</span>
    <span>MADE WITH CURIOSITY & A LITTLE PINK ✳</span>
  </div>
</footer>

    </main>
  );
}

export default App;
