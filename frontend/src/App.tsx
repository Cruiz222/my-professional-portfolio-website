import "./App.css";
import BackgroundPortrait from "./components/BackgroundPortrait";
import Header from "./components/Header";
import About from "./components/About";
import Projects from "./components/Projects";
import InProgress from "./components/InProgress";
import { lazy, Suspense, useEffect, useState } from "react";
import { useProjects } from "./data/useProjects";
const ProjectManager = lazy(() => import("./components/ProjectManager"));

function App() {
  const { projects, loading, error } = useProjects();
  const [hash, setHash] = useState(window.location.hash);
  useEffect(() => {
    const update = () => setHash(window.location.hash);
    window.addEventListener("hashchange", update);
    return () => window.removeEventListener("hashchange", update);
  }, []);
  useEffect(() => {
    if (hash === "#manage-projects" || hash === "#admin") return;

    const elements = document.querySelectorAll<HTMLElement>(
      "#main > .section, .project-card, .skill-grid article, .milestones article, .building-grid > *"
    );

    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -45px 0px",
      }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, [hash, projects, loading]);

  if (hash === "#manage-projects" || hash === "#admin") {
    return (
      <Suspense
        fallback={
          <main>
            <p role="status">Loading project manager…</p>
          </main>
        }
      >
        <ProjectManager />
      </Suspense>
    );
  }
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <BackgroundPortrait />
      <Header />
      <main id="main">
        <About />
        <Projects
          title="Selected projects"
          projects={projects}
          loading={loading}
          error={error}
        />
        <InProgress projects={projects.filter((project) => project.status === "in-progress" || project.status === "concept")} />
        <section id="skills" className="section">
          <p className="eyebrow">03 / Skills & direction</p>
          <h2>A foundation built through practice.</h2>
          <div className="skill-grid">
            <article>
              <span className="card-number">01</span>
              <h3>Software engineering</h3>
              <p>Building practical skills through software projects.</p>
            </article>
            <article>
              <span className="card-number">02</span>
              <h3>Artificial intelligence</h3>
              <p>
                Exploring intelligent applications, model integration, and
                reliable AI systems.
              </p>
              <span className="status">Learning focus</span>
            </article>
            <article>
              <span className="card-number">03</span>
              <h3>Cybersecurity</h3>
              <p>
                Developing a foundation in secure application design, defensive
                security, and AI security.
              </p>
              <span className="status">Learning focus</span>
            </article>
          </div>
        </section>
        <section id="journey" className="section journey">
          <div>
            <p className="eyebrow">04 / Engineering journey</p>
            <h2>
              Build. Understand.
              <br />
              Improve.
            </h2>
            <p>
              This portfolio is also my engineering laboratory: a place to
              practice, document decisions, and develop with security in mind.
            </p>
          </div>
          <div className="milestones">
            <article>
              <span className="status">Current foundation</span>
              <h3>Building for the web</h3>
              <p>
                Developing this portfolio with React and TypeScript, from
                reusable components to interactive project views.
              </p>
            </article>
            <article>
              <span className="status">Next steps</span>
              <h3>Intelligent, secure systems</h3>
              <p>
                Deepening Python, backend engineering, and security fundamentals
                through practical projects.
              </p>
            </article>
            <article>
              <span className="status">Certifications</span>
              <h3>Learning backed by evidence</h3>
              <p>Verified credentials will be added here as they are earned.</p>
            </article>
          </div>
        </section>
        <section id="contact" className="section contact">
          <p className="eyebrow">05 / Contact</p>
          <h2>
            Good work starts
            <br />
            with a conversation.
          </h2>
          <p>
            Interested in software engineering, AI, and cybersecurity
            collaborations.
          </p>
          <div className="contact-actions">
            <a className="button primary" href="mailto:destainlex5050@gmail.com">Email me ↗</a>
            <a className="button" href="https://www.linkedin.com/in/cruiztech" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
            <a className="button" href="https://github.com/Cruiz222" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
          </div>
          <a className="contact-email" href="mailto:destainlex5050@gmail.com">destainlex5050@gmail.com</a>
        </section>
      </main>
      <footer>
        <a className="brand" href="#about">
          Cruiz<span>Tech.</span>
        </a>
        <p>CruizTech · John Abah · Built with curiosity and care.</p>
        <a href="#about">Back to top ↑</a>
      </footer>
    </>
  );
}

export default App;
