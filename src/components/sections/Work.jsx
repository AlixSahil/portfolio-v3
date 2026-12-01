import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, m } from 'motion/react';
import { LuArrowUpRight, LuX, LuPlus, LuExternalLink, LuChevronLeft, LuChevronRight, LuArrowLeft, LuArrowRight } from 'react-icons/lu';
import { FaGithub } from 'react-icons/fa6';
import { projects } from '../../data/portfolio.js';
import SectionHeader from '../ui/SectionHeader.jsx';
import { EASE } from '../ui/Reveal.jsx';
import ProjectPreview from '../ui/ProjectPreview.jsx';
import TechBadge from '../ui/TechBadge.jsx';
import { getLenis } from '../../hooks/useSmoothScroll.js';
import { trackSpotlight } from '../../hooks/spotlight.js';
import useReducedMotion from '../../hooks/useReducedMotion.js';

function ContextTag({ project }) {
  return (
    <span className="context-tag">
      {project.contextLogo && (
        <span className="context-logo">
          <img src={project.contextLogo} alt="" width="20" height="20" loading="lazy" decoding="async" />
        </span>
      )}
      {project.context}
    </span>
  );
}

function ProjectLinks({ project, onOpen, compact = false }) {
  return (
    <div className="project-links">
      <button type="button" className={`btn btn-secondary${compact ? ' btn-sm' : ''}`} onClick={() => onOpen(project)}>
        <LuPlus aria-hidden="true" />
        Case study
        <span className="sr-only">: {project.title}</span>
      </button>
      {project.demo && (
        <a className={`btn btn-ghost${compact ? ' btn-sm' : ''}`} href={project.demo} target="_blank" rel="noopener noreferrer">
          Live site
          <LuArrowUpRight aria-hidden="true" />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      )}
      {project.repo && (
        <a className={`btn btn-ghost${compact ? ' btn-sm' : ''}`} href={project.repo} target="_blank" rel="noopener noreferrer">
          <FaGithub aria-hidden="true" />
          Code
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      )}
    </div>
  );
}

function ProjectCard({ project, index, onOpen, reduced }) {
  const featured = project.featured;
  const maxTech = featured ? 5 : 4;
  return (
    <m.article
      layout={reduced ? false : 'position'}
      initial={reduced ? undefined : { opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={reduced ? undefined : { opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.35, ease: EASE }}
      className={`card bento-card spotlight${featured ? ' bento-card--featured' : ' bento-card--enterprise'}`}
      onPointerMove={trackSpotlight}
      aria-labelledby={`p-${project.slug}`}
    >
      <button type="button" className="media-button bento-media" onClick={() => onOpen(project)} aria-label={`Open ${project.title} case study`}>
        <ProjectPreview project={project} variant={featured ? 'featured' : 'card'} />
        <span className="media-cta" aria-hidden="true">
          Case study <LuArrowUpRight />
        </span>
      </button>
      <div className="bento-body">
        <p className="project-meta">
          <span className="project-num">{String(index + 1).padStart(2, '0')}</span>
          {project.category}
        </p>
        <h3 id={`p-${project.slug}`} className="bento-title">
          {project.title}
          <span>{project.subtitle}</span>
        </h3>
        <p className="bento-desc">{project.description}</p>
        <ul className="tech-row" aria-label="Technology stack">
          {project.technologies.slice(0, maxTech).map(t => (
            <li key={t}>
              <TechBadge name={t} size="sm" />
            </li>
          ))}
          {project.technologies.length > maxTech && <li className="tech-more">+{project.technologies.length - maxTech}</li>}
        </ul>
        <div className="bento-foot">
          <ContextTag project={project} />
          <ProjectLinks project={project} onOpen={onOpen} compact />
        </div>
      </div>
    </m.article>
  );
}

function CaseStudyDialog({ project, allProjects, onSelect, onClose }) {
  const dialogRef = useRef(null);
  const scrollRef = useRef(null);
  const closeRef = useRef(null);
  const triggerRef = useRef(null);
  const closeTimerRef = useRef(0);
  const [closing, setClosing] = useState(false);
  const reduced = useReducedMotion();

  const currentIndex = project ? allProjects.findIndex(p => p.slug === project.slug) : -1;
  const prevProject = currentIndex >= 0 ? allProjects[(currentIndex - 1 + allProjects.length) % allProjects.length] : null;
  const nextProject = currentIndex >= 0 ? allProjects[(currentIndex + 1) % allProjects.length] : null;

  const finalizeClose = useCallback(() => {
    window.clearTimeout(closeTimerRef.current);
    const dialog = dialogRef.current;
    if (dialog?.open) dialog.close();
    setClosing(false);
    const lenis = getLenis();
    lenis?.start();
    document.documentElement.classList.remove('is-locked');
    const trigger = triggerRef.current;
    triggerRef.current = null;
    onClose();
    window.requestAnimationFrame(() => {
      if (trigger && typeof trigger.focus === 'function' && document.contains(trigger)) {
        trigger.focus({ preventScroll: true });
      }
    });
  }, [onClose]);

  const requestClose = useCallback(() => {
    const dialog = dialogRef.current;
    if (!dialog?.open || closing) return;
    if (reduced) {
      finalizeClose();
      return;
    }
    setClosing(true);
    closeTimerRef.current = window.setTimeout(finalizeClose, 220);
  }, [closing, finalizeClose, reduced]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!project || !dialog) return undefined;

    window.clearTimeout(closeTimerRef.current);
    setClosing(false);

    if (!dialog.open) {
      triggerRef.current = document.activeElement;
      dialog.showModal();
      closeRef.current?.focus({ preventScroll: true });
    }
    scrollRef.current?.scrollTo({ top: 0, behavior: 'auto' });

    const lenis = getLenis();
    lenis?.stop();
    document.documentElement.classList.add('is-locked');
    return undefined;
  }, [project]);

  useEffect(() => () => {
    window.clearTimeout(closeTimerRef.current);
    getLenis()?.start();
    document.documentElement.classList.remove('is-locked');
  }, []);

  useEffect(() => {
    if (!project) return undefined;
    const onKeyDown = event => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      if (event.key === 'ArrowLeft' && prevProject) {
        event.preventDefault();
        onSelect(prevProject);
      } else if (event.key === 'ArrowRight' && nextProject) {
        event.preventDefault();
        onSelect(nextProject);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, prevProject, nextProject, onSelect]);

  return (
    <dialog
      ref={dialogRef}
      className={`case-dialog${closing ? ' is-closing' : ''}`}
      aria-labelledby={project ? 'case-title' : undefined}
      onCancel={event => {
        event.preventDefault();
        requestClose();
      }}
      onClick={event => {
        if (event.target === event.currentTarget) requestClose();
      }}
    >
      {project && (
        <div className="case-panel" ref={scrollRef} data-lenis-prevent>
          <header className="case-head">
            <div>
              <p className="project-meta">
                <span className="project-num">{String(currentIndex + 1).padStart(2, '0')}</span>
                {project.category}
              </p>
              <h2 id="case-title" className="case-title">
                {project.title}
              </h2>
              <p className="case-subtitle">{project.subtitle}</p>
            </div>

            <div className="case-head-actions">
              <span className="case-counter" aria-label={`Project ${currentIndex + 1} of ${allProjects.length}`}>
                {String(currentIndex + 1).padStart(2, '0')} / {String(allProjects.length).padStart(2, '0')}
              </span>
              {prevProject && (
                <button
                  type="button"
                  className="icon-btn"
                  onClick={() => onSelect(prevProject)}
                  aria-label={`Previous project: ${prevProject.title}`}
                  title={`Previous: ${prevProject.title} (←)`}
                >
                  <LuChevronLeft aria-hidden="true" />
                </button>
              )}
              {nextProject && (
                <button
                  type="button"
                  className="icon-btn"
                  onClick={() => onSelect(nextProject)}
                  aria-label={`Next project: ${nextProject.title}`}
                  title={`Next: ${nextProject.title} (→)`}
                >
                  <LuChevronRight aria-hidden="true" />
                </button>
              )}
              <button ref={closeRef} type="button" className="icon-btn case-close" onClick={requestClose} aria-label="Close case study">
                <LuX aria-hidden="true" />
              </button>
            </div>
          </header>

          <ProjectPreview key={project.slug} project={project} variant="dialog" />

          <div className="case-grid">
            <section className="case-block case-block--wide">
              <h3>Overview</h3>
              <p>{project.description}</p>
            </section>

            <section className="case-block">
              <h3>The problem</h3>
              <p>{project.problem}</p>
            </section>

            <section className="case-block">
              <h3>My contribution</h3>
              <ul className="case-list">
                {project.contribution.map(item => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>

            {project.outcome && (
              <section className="case-block case-block--wide case-outcome">
                <h3>Outcome</h3>
                <p>{project.outcome}</p>
              </section>
            )}

            {project.architecture?.length > 0 && (
              <section className="case-block case-block--wide">
                <h3>System architecture</h3>
                <ol className="case-arch">
                  {project.architecture.map((node, i) => (
                    <li key={node.layer} className="case-arch-node">
                      <span className="case-arch-step">0{i + 1}</span>
                      <span className="case-arch-layer">{node.layer}</span>
                      <span className="case-arch-detail">{node.detail}</span>
                    </li>
                  ))}
                </ol>
              </section>
            )}

            <section className="case-block">
              <h3>Key features</h3>
              <ul className="chip-list">
                {project.features.map(f => (
                  <li key={f} className="chip">
                    {f}
                  </li>
                ))}
              </ul>
            </section>

            <section className="case-block">
              <h3>Technology</h3>
              <ul className="tech-row">
                {project.technologies.map(t => (
                  <li key={t}>
                    <TechBadge name={t} size="sm" />
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <footer className="case-foot">
            <ContextTag project={project} />
            <div className="project-links">
              {project.demo && (
                <a className="btn btn-primary" href={project.demo} target="_blank" rel="noopener noreferrer">
                  Visit live site
                  <LuExternalLink aria-hidden="true" />
                </a>
              )}
              {project.repo && (
                <a className="btn btn-secondary" href={project.repo} target="_blank" rel="noopener noreferrer">
                  <FaGithub aria-hidden="true" />
                  View code
                </a>
              )}
              {!project.demo && !project.repo && <p className="case-note">Internal business application, so there is no public demo.</p>}
            </div>
          </footer>

          {prevProject && nextProject && (
            <nav className="case-pager" aria-label="Switch case study">
              <button type="button" className="case-pager-btn" onClick={() => onSelect(prevProject)}>
                <LuArrowLeft aria-hidden="true" />
                <span>
                  <small>Previous</small>
                  <strong>{prevProject.title}</strong>
                </span>
              </button>
              <button type="button" className="case-pager-btn case-pager-btn--next" onClick={() => onSelect(nextProject)}>
                <span>
                  <small>Next</small>
                  <strong>{nextProject.title}</strong>
                </span>
                <LuArrowRight aria-hidden="true" />
              </button>
            </nav>
          )}
        </div>
      )}
    </dialog>
  );
}

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'featured', label: 'Production & Platform' },
  { id: 'enterprise', label: 'Enterprise · Hindalco' }
];

export default function Work({ selectedProject, onSelectProject }) {
  const [internalSelected, setInternalSelected] = useState(null);
  const [filter, setFilter] = useState('all');
  const reduced = useReducedMotion();
  const selected = onSelectProject ? selectedProject : internalSelected;
  const setSelected = onSelectProject || setInternalSelected;

  const counts = useMemo(
    () => ({
      all: projects.length,
      featured: projects.filter(p => p.featured).length,
      enterprise: projects.filter(p => !p.featured).length
    }),
    []
  );

  const visibleProjects = useMemo(() => {
    if (filter === 'featured') return projects.filter(p => p.featured);
    if (filter === 'enterprise') return projects.filter(p => !p.featured);
    return projects;
  }, [filter]);

  return (
    <section id="work" className="section section--work" aria-labelledby="work-title">
      <div className="container">
        <div className="work-head">
          <SectionHeader
            index="02"
            eyebrow="Selected work"
            id="work-title"
            title={<>Systems built around <em>real</em> workflows.</>}
            intro="Click any project to inspect its architecture, problem scope and outcome."
          />

          <div className="work-filters" role="group" aria-label="Filter projects">
            {FILTERS.map(tab => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  className={`work-filter${active ? ' is-active' : ''}`}
                  aria-pressed={active}
                  onClick={() => setFilter(tab.id)}
                >
                  {active && (
                    <m.span
                      className="work-filter-bg"
                      layoutId="work-filter-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    />
                  )}
                  <span className="work-filter-label">{tab.label}</span>
                  <span className="work-filter-count">{counts[tab.id]}</span>
                </button>
              );
            })}
          </div>
        </div>

        <m.div
          className="work-grid"
          layout={!reduced}
          initial={reduced ? undefined : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.55, ease: EASE }}
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {visibleProjects.map(project => (
              <ProjectCard
                key={project.slug}
                project={project}
                index={projects.indexOf(project)}
                onOpen={setSelected}
                reduced={reduced}
              />
            ))}
          </AnimatePresence>
        </m.div>
      </div>

      <CaseStudyDialog project={selected} allProjects={projects} onSelect={setSelected} onClose={() => setSelected(null)} />
    </section>
  );
}
