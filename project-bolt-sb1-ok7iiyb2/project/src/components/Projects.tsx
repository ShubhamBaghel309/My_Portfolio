import * as Dialog from '@radix-ui/react-dialog';
import { useRef } from 'react';
import { ArrowRight, ArrowUpRight, Plus, X } from 'lucide-react';
import { archive, projects, type Project } from '../data/portfolio';
import SectionHeading from './SectionHeading';

function ProjectVisual({ project }: { project: Project }) {
  return (
    <div className="project-visual-image-wrap" aria-hidden="true">
      <img
        src={project.image}
        alt={project.title}
        className="project-cover-img"
        loading="lazy"
      />
      <div className="project-image-overlay">
        <span className="project-category-badge">{project.category}</span>
        <span className="project-zoom-hint">Explore Details <ArrowUpRight size={14} /></span>
      </div>
    </div>
  );
}

function ProjectDetails({ project, restoreFocus }: { project: Project; restoreFocus: () => void }) {
  return (
    <Dialog.Portal>
      <Dialog.Overlay className="dialog-overlay" />
      <Dialog.Content className="project-dialog" onCloseAutoFocus={event => { event.preventDefault(); restoreFocus(); }}>
        <div className="dialog-top">
          <p className="eyebrow">{project.category}</p>
          <Dialog.Close className="icon-button" aria-label="Close project details"><X size={22} /></Dialog.Close>
        </div>
        <Dialog.Title className="dialog-title">{project.title}</Dialog.Title>
        <Dialog.Description className="dialog-description">{project.detail}</Dialog.Description>
        <div className="dialog-visual">
          <img src={project.image} alt={project.title} className="dialog-preview-image" />
        </div>
        <h3 className="detail-heading">Inside the project</h3>
        <ul className="feature-list">
          {project.features.map(feature => <li key={feature}>{feature}</li>)}
        </ul>
        <div className="project-tags">
          {project.technologies.map(tech => <span key={tech}>{tech}</span>)}
        </div>
        <a className="button button-dark" href={project.link} target="_blank" rel="noreferrer">
          {project.linkLabel} <ArrowUpRight size={17} />
        </a>
      </Dialog.Content>
    </Dialog.Portal>
  );
}

function FeaturedProject({ project }: { project: Project }) {
  const source = useRef<HTMLButtonElement | null>(null);
  return (
    <Dialog.Root>
      <article className="project-card">
        <Dialog.Trigger
          className="visual-trigger"
          onClick={event => { source.current = event.currentTarget; }}
          aria-label={'Explore ' + project.title}
        >
          <ProjectVisual project={project} />
        </Dialog.Trigger>
        <div className="project-content">
          <p className="project-category">{project.category}</p>
          <h3>{project.title}</h3>
          <p className="project-description">{project.description}</p>
          <div className="project-tags">
            {project.technologies.map(tech => <span key={tech}>{tech}</span>)}
          </div>
          <div className="project-links">
            <Dialog.Trigger
              className="text-link"
              onClick={event => { source.current = event.currentTarget; }}
            >
              Explore project <Plus size={16} />
            </Dialog.Trigger>
            <a
              href={project.link}
              target="_blank"
              rel="noreferrer"
              aria-label={project.linkLabel + ': ' + project.title}
            >
              <ArrowUpRight size={21} />
            </a>
          </div>
        </div>
      </article>
      <ProjectDetails project={project} restoreFocus={() => source.current?.focus()} />
    </Dialog.Root>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section work-section shell">
      <SectionHeading
        number="01"
        label="FEATURED PORTFOLIO"
        title="My Most Impactful Projects"
      >
        <p>
          From first-principles model architectures to production conversational agents and healthcare platforms.<br />
          Built for reliability, speed, and real-world impact.
        </p>
      </SectionHeading>
      <div className="project-grid">
        {projects.map(project => <FeaturedProject key={project.id} project={project} />)}
      </div>
      <details className="project-archive">
        <summary>
          Earlier explorations <span>06 projects <Plus size={17} /></span>
        </summary>
        <div className="archive-grid">
          {archive.map(project => (
            <a
              key={project.repo}
              href={'https://github.com/ShubhamBaghel309/' + project.repo}
              target="_blank"
              rel="noreferrer"
            >
              <div>
                <h3>{project.title}</h3>
                <p>{project.note}</p>
              </div>
              <ArrowUpRight size={20} />
            </a>
          ))}
        </div>
      </details>
      <a
        href="https://github.com/ShubhamBaghel309?tab=repositories"
        className="text-link all-repos"
        target="_blank"
        rel="noreferrer"
      >
        More experiments on GitHub <ArrowRight size={16} />
      </a>
    </section>
  );
}
