import { ArrowDown, ArrowRight, ArrowUpRight, Github, Linkedin, Trophy, Sparkles, Briefcase, GraduationCap } from 'lucide-react';
import { profile } from '../data/portfolio';

export default function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="hero-inner shell">
        <div className="hero-main">
          <div className="hero-copy">
            <div className="hero-eyebrow-badge">
              <span className="status-dot pulse" />
              <span className="hero-eyebrow-text">AI / ML ENGINEER &amp; BUILDER</span>
            </div>

            <h1 id="hero-title">
              Making AI<br />work in the<br /><span>real world.</span>
            </h1>

            <div className="hero-bio-block">
              <p className="hero-description">
                I am <strong>Shubham Baghel</strong>, a 4th-year undergrad at <strong>NIT Kurukshetra</strong> with <strong>6 months of AI engineering internship experience</strong>. I am an upcoming <strong>Software Engineering Intern at IndiaMART</strong> for Winter 2026.
              </p>
              <p className="hero-subdescription">
                As a freelance AI/ML builder and researcher, I have worked on <strong>3 freelance client projects</strong>—including architecting the conversational AI and patient platform for <a href="https://prognovahealth.com" target="_blank" rel="noreferrer" className="prognova-inline-link"><strong>prognovahealth.com</strong> <ArrowUpRight size={14} /></a>.
              </p>
            </div>

            <div className="hero-actions">
              <a href="#projects" className="button button-dark">Explore my work <ArrowRight size={17} /></a>
              <a href={profile.github} className="text-link" target="_blank" rel="noreferrer"><Github size={17} /> GitHub <ArrowUpRight size={14} /></a>
              <a href={profile.linkedin} className="text-link" target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn <ArrowUpRight size={14} /></a>
            </div>

            <div className="hero-pills">
              <span className="hero-pill"><GraduationCap size={15} /> NIT Kurukshetra · 4th Year</span>
              <span className="hero-pill"><Briefcase size={15} /> Upcoming SWE Intern @ IndiaMART (Winter '26)</span>
              <span className="hero-pill"><Sparkles size={15} /> 6 Mo. AI Intern &amp; 3 Freelance Projects</span>
            </div>
          </div>

          <div className="hero-glorified-feature">
            <div className="glorified-card">
              <div className="glorified-card-header">
                <div className="glorified-trophy-badge">
                  <Trophy size={16} />
                  <span>NATIONAL RUNNER-UP</span>
                </div>
                <span className="glorified-event-name">Flipkart GRiD 8.0</span>
              </div>

              <div className="glorified-image-container">
                <img
                  src="/images/projects/flipkart-grid-team.png"
                  alt="Team Quadrents with the National Runner-Up Award at Flipkart GRiD 8.0"
                  className="glorified-team-image"
                  loading="eager"
                />
                <div className="glorified-prize-overlay">
                  <strong>₹75,000</strong>
                  <span>CASH PRIZE · TEAM QUADRENTS</span>
                </div>
              </div>

              <div className="glorified-card-content">
                <div className="glorified-title-row">
                  <div>
                    <h3>AI Engineering Track</h3>
                    <p className="glorified-subtitle">Flipkart's Flagship National Tech Challenge</p>
                  </div>
                  <span className="glorified-rank-pill">National Stage</span>
                </div>

                <p className="glorified-description">
                  Awarded National Runner-Up for building an autonomous conversational shopping assistant with hybrid retrieval and deterministic intent routing.
                </p>

                <div className="glorified-metrics-grid">
                  <div className="glorified-metric">
                    <strong>0.985</strong>
                    <span>Slot F1</span>
                  </div>
                  <div className="glorified-metric">
                    <strong>98%</strong>
                    <span>Completion</span>
                  </div>
                  <div className="glorified-metric">
                    <strong>0.651</strong>
                    <span>NDCG@5</span>
                  </div>
                </div>

                <div className="glorified-footer-links">
                  <a
                    href="https://github.com/ShubhamBaghel309/Grid8.0_Quadrents"
                    target="_blank"
                    rel="noreferrer"
                    className="glorified-repo-btn"
                  >
                    View Winning Project <ArrowUpRight size={15} />
                  </a>
                  <a href="#recognition" className="glorified-story-link">
                    Full story below
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="hero-bottom">
          <a className="award-line" href="#recognition">
            <Trophy size={18} className="trophy-gold" />
            <span>National Runner-Up at <strong>Flipkart GRiD 8.0</strong> · AI Engineering Track</span>
            <ArrowUpRight size={16} />
          </a>
          <a href="#projects" className="scroll-link">
            SCROLL TO EXPLORE <ArrowDown size={14} />
          </a>
        </div>
      </div>
    </section>
  );
}
