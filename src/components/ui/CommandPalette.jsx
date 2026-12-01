import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  LuSearch,
  LuFolderGit2,
  LuHash,
  LuCopy,
  LuCheck,
  LuSun,
  LuMoon,
  LuDownload,
  LuArrowUpRight,
  LuCornerDownLeft
} from 'react-icons/lu';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6';
import { navItems, profile, projects } from '../../data/portfolio.js';
import { getLenis, scrollToTarget } from '../../hooks/useSmoothScroll.js';

async function copyEmail() {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(profile.email);
    return;
  }
  const area = document.createElement('textarea');
  area.value = profile.email;
  area.setAttribute('readonly', '');
  area.style.position = 'fixed';
  area.style.opacity = '0';
  document.body.appendChild(area);
  area.select();
  document.execCommand('copy');
  document.body.removeChild(area);
}

export default function CommandPalette({ open, onClose, onOpenProject, theme, onToggleTheme }) {
  const dialogRef = useRef(null);
  const inputRef = useRef(null);
  const listRef = useRef(null);
  const triggerRef = useRef(null);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  const closeCleanly = useCallback(
    (restoreFocus = true) => {
      const dialog = dialogRef.current;
      if (dialog?.open) dialog.close();
      getLenis()?.start();
      document.documentElement.classList.remove('is-locked');
      onClose();
      const trigger = triggerRef.current;
      triggerRef.current = null;
      if (restoreFocus) {
        window.requestAnimationFrame(() => {
          if (trigger && typeof trigger.focus === 'function' && document.contains(trigger)) {
            trigger.focus({ preventScroll: true });
          }
        });
      }
    },
    [onClose]
  );

  const commands = useMemo(() => {
    const projectItems = projects.map(p => ({
      id: `project-${p.slug}`,
      group: 'Case studies',
      label: p.title,
      hint: p.subtitle,
      keywords: `${p.category} ${p.context} ${p.technologies.join(' ')}`,
      icon: LuFolderGit2,
      run: () => {
        const trigger = triggerRef.current;
        closeCleanly(false);
        if (trigger && typeof trigger.focus === 'function' && document.contains(trigger)) {
          trigger.focus({ preventScroll: true });
        }
        onOpenProject(p);
      }
    }));

    const sectionItems = [
      ...navItems.map(item => ({
        id: `nav-${item.id}`,
        group: 'Sections',
        label: `Go to ${item.label}`,
        hint: `#${item.id}`,
        keywords: item.label,
        icon: LuHash,
        run: () => {
          closeCleanly(false);
          scrollToTarget(`#${item.id}`);
        }
      })),
      {
        id: 'nav-top',
        group: 'Sections',
        label: 'Back to top',
        hint: '#top',
        keywords: 'hero home top',
        icon: LuHash,
        run: () => {
          closeCleanly(false);
          scrollToTarget(0);
        }
      }
    ];

    const actionItems = [
      {
        id: 'action-copy-email',
        group: 'Quick actions',
        label: copied ? 'Copied email to clipboard' : 'Copy email address',
        hint: profile.email,
        keywords: 'email mail contact copy',
        icon: copied ? LuCheck : LuCopy,
        run: async () => {
          try {
            await copyEmail();
            setCopied(true);
            window.setTimeout(() => {
              setCopied(false);
              closeCleanly();
            }, 650);
          } catch {
            closeCleanly();
          }
        }
      },
      {
        id: 'action-theme',
        group: 'Quick actions',
        label: theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme',
        hint: 'Theme',
        keywords: 'dark light mode theme appearance',
        icon: theme === 'dark' ? LuSun : LuMoon,
        run: () => {
          onToggleTheme();
          closeCleanly();
        }
      },
      {
        id: 'action-resume',
        group: 'Quick actions',
        label: 'Download résumé (PDF)',
        hint: 'Sahil-Ali-Resume.pdf',
        keywords: 'resume cv pdf download',
        icon: LuDownload,
        run: () => {
          const a = document.createElement('a');
          a.href = profile.resume;
          a.download = '';
          a.click();
          closeCleanly();
        }
      },
      {
        id: 'action-github',
        group: 'Quick actions',
        label: 'Open GitHub profile',
        hint: `@${profile.githubHandle}`,
        keywords: 'github code repos',
        icon: FaGithub,
        external: true,
        run: () => {
          window.open(profile.github, '_blank', 'noopener,noreferrer');
          closeCleanly();
        }
      },
      {
        id: 'action-linkedin',
        group: 'Quick actions',
        label: 'Open LinkedIn profile',
        hint: `/in/${profile.linkedinHandle}`,
        keywords: 'linkedin network profile',
        icon: FaLinkedinIn,
        external: true,
        run: () => {
          window.open(profile.linkedin, '_blank', 'noopener,noreferrer');
          closeCleanly();
        }
      }
    ];

    return [...projectItems, ...sectionItems, ...actionItems];
  }, [closeCleanly, copied, onOpenProject, onToggleTheme, theme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(item => `${item.label} ${item.hint} ${item.keywords}`.toLowerCase().includes(q));
  }, [commands, query]);

  const grouped = useMemo(() => {
    const map = new Map();
    filtered.forEach((item, index) => {
      if (!map.has(item.group)) map.set(item.group, []);
      map.get(item.group).push({ ...item, flatIndex: index });
    });
    return Array.from(map.entries());
  }, [filtered]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;

    if (open) {
      if (!dialog.open) {
        triggerRef.current = document.activeElement;
        dialog.showModal();
      }
      setQuery('');
      setActiveIndex(0);
      setCopied(false);
      getLenis()?.stop();
      document.documentElement.classList.add('is-locked');
      window.requestAnimationFrame(() => inputRef.current?.focus());
    } else if (dialog.open) {
      dialog.close();
      getLenis()?.start();
      document.documentElement.classList.remove('is-locked');
    }

    return undefined;
  }, [open]);

  useEffect(() => {
    const activeEl = listRef.current?.querySelector('[data-active="true"]');
    activeEl?.scrollIntoView({ block: 'nearest' });
  }, [activeIndex, filtered.length]);

  const onInputKeyDown = event => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (filtered.length) setActiveIndex(i => (i + 1) % filtered.length);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (filtered.length) setActiveIndex(i => (i - 1 + filtered.length) % filtered.length);
    } else if (event.key === 'Enter') {
      const chosen = filtered[activeIndex];
      if (chosen) {
        event.preventDefault();
        chosen.run();
      }
    }
  };

  const activeItem = filtered[activeIndex];

  return (
    <dialog
      ref={dialogRef}
      className="cmd-dialog"
      aria-label="Quick command palette"
      onCancel={event => {
        event.preventDefault();
        closeCleanly();
      }}
      onClick={event => {
        if (event.target === event.currentTarget) closeCleanly();
      }}
    >
      <div className="cmd-panel" data-lenis-prevent>
        <div className="cmd-search">
          <LuSearch className="cmd-search-icon" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            className="cmd-input"
            placeholder="Jump to a project, section, or action…"
            value={query}
            onChange={e => setQuery(e.target.value)}
            onKeyDown={onInputKeyDown}
            role="combobox"
            aria-expanded={open}
            aria-controls="cmd-listbox"
            aria-activedescendant={activeItem ? `cmd-opt-${activeItem.id}` : undefined}
            aria-label="Search commands"
            autoComplete="off"
            spellCheck={false}
          />
          <button type="button" className="cmd-esc" onClick={closeCleanly} aria-label="Close command palette">
            Esc
          </button>
        </div>

        <div id="cmd-listbox" ref={listRef} className="cmd-results" role="listbox" aria-label="Commands">
          {grouped.length === 0 ? (
            <p className="cmd-empty">No matching projects, sections, or actions.</p>
          ) : (
            grouped.map(([group, items]) => (
              <div className="cmd-group" key={group}>
                <p className="cmd-group-label">{group}</p>
                <ul>
                  {items.map(item => {
                    const Icon = item.icon;
                    const isActive = item.flatIndex === activeIndex;
                    return (
                      <li key={item.id}>
                        <button
                          id={`cmd-opt-${item.id}`}
                          type="button"
                          role="option"
                          aria-selected={isActive}
                          data-active={isActive}
                          className={`cmd-item${isActive ? ' is-active' : ''}`}
                          onMouseEnter={() => setActiveIndex(item.flatIndex)}
                          onClick={item.run}
                        >
                          <span className="cmd-item-icon" aria-hidden="true">
                            <Icon />
                          </span>
                          <span className="cmd-item-label">{item.label}</span>
                          <span className="cmd-item-hint">{item.hint}</span>
                          {item.external ? (
                            <LuArrowUpRight className="cmd-item-enter" aria-hidden="true" />
                          ) : (
                            <LuCornerDownLeft className="cmd-item-enter" aria-hidden="true" />
                          )}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))
          )}
        </div>

        <div className="cmd-foot" aria-hidden="true">
          <span>
            <kbd>↑</kbd>
            <kbd>↓</kbd> Navigate
          </span>
          <span>
            <kbd>↵</kbd> Select
          </span>
          <span>
            <kbd>Esc</kbd> Close
          </span>
        </div>
      </div>
    </dialog>
  );
}
