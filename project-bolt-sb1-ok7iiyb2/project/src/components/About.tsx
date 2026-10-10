import { ArrowUpRight } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { profile } from '../data/portfolio';

const focus = [
  { number: '01', title: 'Language & agents', description: 'LLMs, RAG, LangGraph, hybrid retrieval, and systems that know when to use a tool.' },
  { number: '02', title: 'Models & learning', description: 'PyTorch, TensorFlow, transformers, diffusion models, and LoRA fine-tuning.' },
  { number: '03', title: 'Engineering & product', description: 'Python, C++, SQL, REST APIs, Django, and thoughtful interfaces for complex workflows.' },
];

export default function About() {
  return <section id="about" className="section shell about-section">
    <SectionHeading number="03" label="A LITTLE ABOUT ME" title="Curious by nature."><a className="text-link" href={profile.linkedin} target="_blank" rel="noreferrer">More on LinkedIn <ArrowUpRight size={16} /></a></SectionHeading>
    <div className="about-layout"><div className="about-copy"><p className="about-lead">I like understanding how things work.<br /><span>Then making them work better.</span></p><p>I’m Shubham Baghel, a 4th-year undergrad pursuing Artificial Intelligence and Machine Learning at NIT Kurukshetra. I bring 6 months of AI engineering internship experience and am an upcoming Software Engineering Intern at IndiaMART for Winter 2026.</p><p>As an active freelance AI/ML builder &amp; researcher, I have delivered 3 freelance client projects—including engineering the conversational intelligence and cross-border care journey at <a href="https://prognovahealth.com" target="_blank" rel="noreferrer" className="text-link">prognovahealth.com <ArrowUpRight size={14} /></a>.</p><p>My engineering spans first-principles transformer implementations, agentic tool-use frameworks, and end-to-end full-stack architectures built for reliability and speed.</p><div className="education-line"><span className="education-mark">N</span><div><strong>National Institute of Technology, Kurukshetra</strong><span>B.Tech · Artificial Intelligence &amp; Machine Learning (4th Year Undergrad)</span></div></div></div><div className="focus-list">{focus.map(item => <div key={item.number} className="focus-item"><span>{item.number}</span><div><h3>{item.title}</h3><p>{item.description}</p></div></div>)}</div></div>
    <div className="credentials"><span className="eyebrow">CONTINUOUS LEARNING</span><p>Azure AI-900 <span>·</span> Supervised Machine Learning <span>·</span> Google Cloud GenAI <span>·</span> Postman API Fundamentals</p></div>
  </section>;
}
