import React, { useMemo, useState } from 'react';
import { AnimatePresence, m } from 'motion/react';
import {
  LuPanelsTopLeft,
  LuServer,
  LuCodeXml,
  LuSparkles,
  LuArrowUpRight,
  LuX,
  LuBriefcase,
  LuFolderGit2
} from 'react-icons/lu';
import { skillGroups, foundations, projects, experience } from '../../data/portfolio.js';
import SectionHeader from '../ui/SectionHeader.jsx';
import { Reveal, RevealItem, EASE } from '../ui/Reveal.jsx';
import TechBadge, { TechIcon } from '../ui/TechBadge.jsx';
import { trackSpotlight } from '../../hooks/spotlight.js';
import { scrollToTarget } from '../../hooks/useSmoothScroll.js';

const groupIcons = {
  frontend: LuPanelsTopLeft,
  backend: LuServer,
  languages: LuCodeXml,
  ai: LuSparkles
};

// Normalize subtle naming aliases across portfolio sections.
const SKILL_ALIASES = {
  Oracle: ['Oracle', 'Oracle Database'],
  'Tally ERP': ['Tally ERP', 'Tally ERP integration']
};

function matchesSkill(list = [], target) {
  const keys = SKILL_ALIASES[target] || [target];
  return list.some(item => keys.includes(item));
}

function getUsageForSkill(skill) {
  const matchedProjects = projects.filter(
    p => matchesSkill(p.technologies, skill) || matchesSkill(p.features, skill)
  );
  const matchedRoles = experience.filter(role => matchesSkill(role.stack, skill));
  return { projects: matchedProjects, roles: matchedRoles };
}

export default function Skills({ onOpenProject }) {
  const [selectedSkill, setSelectedSkill] = useState(null);

  const usageMap = useMemo(() => {
    const map = new Map();
    for (const group of skillGroups) {
      for (const skill of group.skills) {
        map.set(skill, getUsageForSkill(skill));
      }
    }
    return map;
  }, []);

  const activeUsage = selectedSkill ? usageMap.get(selectedSkill) : null;

  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <div className="container">
        <SectionHeader
          index="04"
          eyebrow="Stack"
          id="skills-title"
          title={<>A practical stack for shipping <em>full</em> systems.</>}
          intro="Tools used in production — select any numbered badge to jump to the matching projects and roles."
        />

        <Reveal stagger className="skills-bento">
          {skillGroups.map(group => {
            const Icon = groupIcons[group.id] || LuCodeXml;
            return (
              <RevealItem as="article" key={group.id} className={`card skill-card skill-card--${group.id} spotlight`} onPointerMove={trackSpotlight}>
                <div className="skill-head">
                  <div className="skill-title-wrap">
                    <span className="skill-icon" aria-hidden="true">
                      <Icon />
                    </span>
                    <h3>{group.title}</h3>
                  </div>
                  <span className="skill-count">{String(group.skills.length).padStart(2, '0')}</span>
                </div>
                <ul className="tech-row" aria-label={group.title}>
                  {group.skills.map(skill => {
                    const usage = usageMap.get(skill);
                    const total = (usage?.projects.length || 0) + (usage?.roles.length || 0);
                    return (
                      <li key={skill}>
                        <TechBadge
                          name={skill}
                          size="sm"
                          count={total}
                          active={selectedSkill === skill}
                          onClick={total > 0 ? () => setSelectedSkill(curr => (curr === skill ? null : skill)) : undefined}
                        />
                      </li>
                    );
                  })}
                </ul>
              </RevealItem>
            );
          })}
        </Reveal>

        <AnimatePresence initial={false}>
          {selectedSkill && activeUsage && (
            <m.aside
              key={selectedSkill}
              className="card stack-proof"
              aria-live="polite"
              aria-label={`Projects and roles using ${selectedSkill}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.28, ease: EASE }}
            >
              <div className="stack-proof-head">
                <div className="stack-proof-title">
                  <TechIcon name={selectedSkill} className="stack-proof-icon" />
                  <div>
                    <p className="stack-proof-kicker">Used in production</p>
                    <h4>{selectedSkill}</h4>
                  </div>
                </div>
                <button
                  type="button"
                  className="icon-btn"
                  onClick={() => setSelectedSkill(null)}
                  aria-label={`Clear ${selectedSkill} filter`}
                >
                  <LuX aria-hidden="true" />
                </button>
              </div>

              <div className="stack-proof-links">
                {activeUsage.projects.map(project => (
                  <button
                    key={project.slug}
                    type="button"
                    className="stack-proof-chip stack-proof-chip--project"
                    onClick={() => onOpenProject?.(project)}
                  >
                    <LuFolderGit2 aria-hidden="true" />
                    <span>
                      <strong>{project.title}</strong>
                      <small>{project.context}</small>
                    </span>
                    <LuArrowUpRight aria-hidden="true" />
                  </button>
                ))}
                {activeUsage.roles.map(role => (
                  <a
                    key={role.company}
                    href="#experience"
                    className="stack-proof-chip"
                    onClick={event => {
                      event.preventDefault();
                      scrollToTarget('#experience');
                    }}
                  >
                    <LuBriefcase aria-hidden="true" />
                    <span>
                      <strong>{role.company}</strong>
                      <small>{role.role}</small>
                    </span>
                    <LuArrowUpRight aria-hidden="true" />
                  </a>
                ))}
              </div>
            </m.aside>
          )}
        </AnimatePresence>

        <Reveal className="foundations">
          <p className="foundations-label">Engineering foundations</p>
          <ul>
            {foundations.map(f => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
