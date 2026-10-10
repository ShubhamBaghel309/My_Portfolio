import { ArrowUpRight, Trophy } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { profile } from '../data/portfolio';

export default function Experience() {
  return <section id="experience" className="section experience-section">
    <div className="shell">
      <SectionHeading number="02" label="EXPERIENCE & RECOGNITION" title="Built. Tested. Recognized."><p>Research, real-world engineering,<br />and a little competitive spirit.</p></SectionHeading>
      <div id="recognition" className="recognition">
        <div className="recognition-copy"><span className="recognition-label"><Trophy size={16} /> FLIPKART GRiD 8.0</span><h3>From an idea<br />to the national stage.</h3><p>National Runner-Up in the AI Engineering Track for our conversational shopping assistant.</p><div className="recognition-award"><strong>₹75,000</strong><span>AWARD · TEAM QUADRENTS</span></div><a href={profile.readme} className="text-link" target="_blank" rel="noreferrer">The story on GitHub <ArrowUpRight size={16} /></a></div>
        <figure className="recognition-photo"><img src="/images/projects/flipkart-grid-team.png" alt="Team Quadrents at Flipkart GRiD 8.0, holding the national runner-up award" loading="lazy" width="1014" height="679" /><figcaption>A team effort. A national finish.</figcaption></figure>
      </div>
      <div className="evaluation-row"><div><strong>0.985</strong><span>Slot F1</span></div><div><strong>0.651</strong><span>NDCG@5</span></div><div><strong>0.98</strong><span>Task completion</span></div><p>Shopping-agent metrics from the reported evaluation.<br /><a href={profile.readme} target="_blank" rel="noreferrer">Read the context <ArrowUpRight size={12} /></a></p></div>
      <div className="experience-list">
        <article className="experience-row upcoming">
          <div className="experience-index">01</div>
          <div className="experience-role">
            <span className="upcoming-tag">Upcoming · Winter 2026</span>
            <h3>Software Engineering Intern</h3>
            <p>IndiaMART InterMESH Ltd.</p>
          </div>
          <div className="experience-description">
            <p>Selected as an upcoming Software Engineering Intern for Winter 2026, focused on scalable backend architectures, high-throughput microservices, and reliable engineering workflows.</p>
            <span className="result-note">Incoming SWE Intern · Winter 2026</span>
          </div>
        </article>
        <article className="experience-row">
          <div className="experience-index">02</div>
          <div className="experience-role">
            <h3>Generative AI / NLP Intern</h3>
            <p>Sukh Sagar Projects Pvt. Ltd.</p>
          </div>
          <div className="experience-description">
            <p>6 months of AI engineering internship experience. Built an HR shortlisting agent with LangGraph, bulk PDF/DOCX parsing, and hybrid retrieval. Designed an MCP tool framework with validation and cross-source consistency checks.</p>
            <span className="result-note">4.83× reported processing speedup through batching and parallelization</span>
          </div>
        </article>
        <article className="experience-row">
          <div className="experience-index">03</div>
          <div className="experience-role">
            <h3>Freelance AI/ML Builder &amp; Researcher</h3>
            <p>Independent Client Work</p>
          </div>
          <div className="experience-description">
            <p>Delivered 3 end-to-end client projects. Architected and launched the conversational intelligence and patient coordination portal at <a href="https://prognovahealth.com" target="_blank" rel="noreferrer" className="text-link">prognovahealth.com <ArrowUpRight size={13} /></a>, integrating LLM intent extraction and multi-currency care discovery.</p>
            <span className="result-note">3 Freelance Projects Delivered · Production Deployments</span>
          </div>
        </article>
        <article className="experience-row">
          <div className="experience-index">04</div>
          <div className="experience-role">
            <h3>Undergraduate Research</h3>
            <p>NIT Kurukshetra · ISRO-funded project</p>
          </div>
          <div className="experience-description">
            <p>Worked on GNSS jamming classification and signal preprocessing. Explored GAN-based reconstruction for jamming mitigation.</p>
            <span className="result-note">Signal processing · Machine learning · Deep learning</span>
          </div>
        </article>
        <article className="experience-row">
          <div className="experience-index">05</div>
          <div className="experience-role">
            <h3>Competitions &amp; Hackathons</h3>
            <p>Building under constraints</p>
          </div>
          <div className="experience-description">
            <p>National Runner-Up at Flipkart GRiD 8.0 (AI Track). Product winner at the NIT Kurukshetra Smart India Hackathon. CodeChef global ranks of 211, 508, and 312; LeetCode Biweekly Contest 167 rank 1743.</p>
            <span className="result-note">National Runner-Up · Algorithms · Teamwork · Product thinking</span>
          </div>
        </article>
      </div>
    </div>
  </section>;
}
