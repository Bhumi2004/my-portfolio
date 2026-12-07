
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

      <section className="about-section" id="about">
        <p className="section-kicker">02 / A LITTLE ABOUT ME</p>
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

     
<footer id="contact">
  <p className="section-kicker">03 / HAVE SOMETHING IN MIND?</p>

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
