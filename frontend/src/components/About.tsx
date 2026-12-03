import { useEffect, useState } from "react";
function About() {
  const [image, setImage] = useState("/profile.png");
  useEffect(() => {
    const load = () => { fetch(import.meta.env.DEV ? "/profile.json" : "/api/content?kind=profile", {cache:"no-store"}).then(r => r.json()).then(d => { setImage(d.image || "/profile.png"); }).catch(() => {}); };
    load(); window.addEventListener("focus", load); window.addEventListener("portfolio-profile-updated", load);
    return () => { window.removeEventListener("focus", load); window.removeEventListener("portfolio-profile-updated", load); };
  }, []);
  return (
    <section id="about" className="hero section">
      <div>
        <p className="eyebrow">CruizTech / John Abah / Engineering portfolio</p>
        <h1>
          Building intelligent
          <br />
          <span>software solutions.</span>
          <br />
          Engineered with intent.
        </h1>
        <p className="hero-intro">
          I'm John Abah, an AI-native software engineer building practical
          applications, intelligent systems, and secure backend solutions.
        </p>
        <div className="hero-capabilities" aria-label="Core capabilities">
          <span>✳ AI Engineering</span>
          <span>⌘ Backend Development</span>
          <span>◈ Cybersecurity</span>
        </div>
        <div className="hero-actions">
          <a className="button primary" href="#projects">
            Explore my projects ↗
          </a>
          <a className="text-link" href="#journey">
            My engineering journey →
          </a>
        </div>
      </div>
      <div className="engineering-panel portrait-panel">
        <img className="floating-portrait" src={image} alt="John Abah at work" />
        <div className="panel-top">
          <span className="live-dot" /> Always learning <span>/ 001</span>
        </div>
        <div className="orbit" aria-hidden="true">
          <div className="orbit-inner">
            <span>JA</span>
            <small>BUILD WITH INTENT</small>
          </div>
          <span className="orbit-label label-software">Software</span>
          <span className="orbit-label label-ai">AI</span>
          <span className="orbit-label label-security">Security</span>
        </div>
        <p>
          Think in systems.
          <br />
          Build with purpose.
        </p>
        <div className="panel-bottom">Curiosity → Practice → Progress</div>
      </div>
      <div className="hero-bottom">
        <span>SOFTWARE ENGINEERING</span>
        <span>ARTIFICIAL INTELLIGENCE</span>
        <span>CYBERSECURITY</span>
      </div>
    </section>
  );
}

export default About;
