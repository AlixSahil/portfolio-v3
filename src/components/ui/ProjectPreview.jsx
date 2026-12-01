import React, { useId, useRef, useState } from 'react';
import useReducedMotion from '../../hooks/useReducedMotion.js';

// Animated app-icon glyphs (one per project), drawn on a 32×32 grid. Classes on inner
// parts drive each glyph's micro-animation in CSS.
export const projectGlyphs = {
  // Shayvera Food: shopping bag with a swaying leaf and a twinkle
  ecommerce: (
    <>
      <path d="M8.5 12h15l-1.3 12.6a2.2 2.2 0 0 1-2.2 2H12a2.2 2.2 0 0 1-2.2-2Z" />
      <path d="M12.5 12v-1.8a3.5 3.5 0 0 1 7 0V12" />
      <path className="pv-leaf pv-fill" d="M16 23.6c-3.3-.9-4.5-4.4-2.2-7.6 3.1.9 4.2 4.4 2.2 7.6Z" />
      <path className="pv-spark pv-accent" d="M26 4.2v3.6M24.2 6h3.6" />
    </>
  ),
  // BEAT 2.0: a field-sales route marching toward a map pin
  platform: (
    <>
      <circle cx="8" cy="24" r="2.2" />
      <path className="pv-route" d="M10.2 23.4c4-1.2 2.5-6.4 6.8-6.4 3.2 0 3.6 2.6 5 2.6" />
      <g className="pv-pin">
        <path d="M22 4.5a5 5 0 0 1 5 5c0 3.8-5 8.5-5 8.5s-5-4.7-5-8.5a5 5 0 0 1 5-5Z" />
        <circle className="pv-fill" cx="22" cy="9.5" r="1.7" />
      </g>
    </>
  ),
  // Aarambh ("beginning"): a sun rising over the horizon
  aarambh: uid => (
    <>
      <defs>
        <clipPath id={`${uid}-horizon`}>
          <rect x="0" y="0" width="32" height="21" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${uid}-horizon)`}>
        <circle className="pv-sun pv-fill" cx="16" cy="21" r="6" />
      </g>
      <path className="pv-rays" d="M16 12.5V10M10 15l-1.8-1.8M22 15l1.8-1.8M8.2 17.8l-2.4-1M23.8 17.8l2.4-1" />
      <path d="M5 21h22" />
      <path d="M10 25.5h12" opacity="0.7" />
    </>
  ),
  // ICMS: a calibration gauge whose needle sweeps and settles
  icms: (
    <>
      <path d="M6 22a10 10 0 0 1 20 0" />
      <path d="M8.9 14.9l1.4 1.4M16 12v2M23.1 14.9l-1.4 1.4" opacity="0.75" />
      <path className="pv-needle" d="M16 22l5-6" />
      <circle className="pv-fill" cx="16" cy="22" r="2.1" />
      <path d="M10 26.5h12" opacity="0.7" />
    </>
  ),
  // Smart Inventory Tracker: a stock crate with a live-tracking ping
  inventory: (
    <>
      <g className="pv-crate">
        <path d="M16 5.5l9 4.5-9 4.5-9-4.5Z" />
        <path d="M7 10v10.5l9 4.5 9-4.5V10M16 14.5V25" />
        <path d="M11.5 7.75l9 4.5" opacity="0.6" />
      </g>
      <circle className="pv-ping pv-accent" cx="26" cy="5" r="2.2" />
      <circle className="pv-fill" cx="26" cy="5" r="2.2" />
    </>
  )
};

export function ProjectGlyph({ tone, size = 'md' }) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const glyph = projectGlyphs[tone];
  return (
    <span className={`pv-logo pv-logo--${size}`} aria-hidden="true">
      <svg className="pv-glyph" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
        {typeof glyph === 'function' ? glyph(`pv${uid}`) : glyph}
      </svg>
    </span>
  );
}

const PREVIEW_META = {
  ecommerce: {
    status: 'Live · Prod',
    headerTitle: 'Storefront & Order Flow',
    headerTag: 'Razorpay · Shiprocket',
    nav: ['Catalogue', 'Checkout', 'Inventory', 'GST Invoices', 'Admin']
  },
  platform: {
    status: 'Enterprise · v2.0',
    headerTitle: 'Distribution & Field Sales',
    headerTag: 'Tally ERP Synced',
    nav: ['Distribution', 'Beat Routes', 'DSR Dashboards', 'Invoices', 'Tally ERP']
  },
  aarambh: {
    status: 'HR Workflow',
    headerTitle: 'Digital Onboarding Pipeline',
    headerTag: '22 HR Documents',
    nav: ['Registration', 'Approvals', '22 HR Docs', 'Progress', 'Access']
  },
  icms: {
    status: 'Audit Ready',
    headerTitle: 'Calibration & Maintenance',
    headerTag: 'REST APIs',
    nav: ['Schedule', 'Calibration', 'Deviations', 'Audit Log']
  },
  inventory: {
    status: 'Live Stock',
    headerTitle: 'Stock Visibility & Alerts',
    headerTag: 'ORDS Feed',
    nav: ['Live Stock', 'Alerts', 'Dashboards', 'Thresholds']
  }
};

// Tone-specific interface composition built strictly from each project's real modules
// and workflows — no invented performance numbers.
function Composition({ project }) {
  const [a, b, c, d] = project.features;
  switch (project.tone) {
    case 'ecommerce':
      return (
        <div className="cmp cmp-shop">
          <div className="cmp-products">
            {['Spices', 'Makhana', 'Dry Fruits', 'Herbal'].map(item => (
              <span className="cmp-product" key={item}>
                <span className="cmp-product-img">
                  <span className="cmp-product-tag">{item}</span>
                </span>
                <span className="cmp-product-name">{item}</span>
                <span className="cmp-product-sub">In stock</span>
              </span>
            ))}
          </div>
          <div className="cmp-checkout">
            <span className="cmp-label">{a}</span>
            <span className="cmp-pill">{b}</span>
          </div>
        </div>
      );

    case 'platform':
      return (
        <div className="cmp cmp-route">
          <div className="cmp-tabs" aria-hidden="true">
            <span className="cmp-tab is-active">{a}</span>
            <span className="cmp-tab">{b}</span>
            <span className="cmp-tab">{c}</span>
          </div>
          <div className="cmp-map-card">
            <div className="cmp-map-top">
              <span className="cmp-mini-kicker">Active beat corridor</span>
              <span className="cmp-mini-badge">{d || 'Tally ERP'}</span>
            </div>
            <svg className="cmp-map" viewBox="0 0 240 92" preserveAspectRatio="none" aria-hidden="true">
              <path className="cmp-map-grid" d="M0 24H240 M0 56H240 M60 0V92 M120 0V92 M180 0V92" />
              <path className="cmp-map-glow" d="M16 74 C 58 74, 58 28, 108 36 S 164 70, 222 18" />
              <path className="cmp-map-route" d="M16 74 C 58 74, 58 28, 108 36 S 164 70, 222 18" />
              <circle className="cmp-map-node" cx="16" cy="74" r="3.5" />
              <circle className="cmp-map-node" cx="108" cy="36" r="3.5" />
              <circle className="cmp-map-node" cx="166" cy="54" r="3" />
              <circle className="cmp-map-halo" cx="222" cy="18" r="8" />
              <circle className="cmp-map-node cmp-map-node--end" cx="222" cy="18" r="4.5" />
            </svg>
          </div>
          <div className="cmp-flow">
            {[
              { label: a, tag: 'Active' },
              { label: c, tag: 'Live' },
              { label: d || 'Tally ERP', tag: 'Synced' }
            ].map(item => (
              <span className="cmp-row" key={item.label}>
                <span className="cmp-dot" />
                <span className="cmp-label">{item.label}</span>
                <span className="cmp-status">{item.tag}</span>
              </span>
            ))}
          </div>
        </div>
      );

    case 'aarambh':
      return (
        <div className="cmp cmp-steps">
          <div className="cmp-step-head">
            <span className="cmp-label">16-step onboarding flow</span>
            <span className="cmp-mini-badge">22 HR docs</span>
          </div>
          <div className="cmp-stepper">
            {Array.from({ length: 16 }, (_, i) => (
              <span key={i} className={`cmp-step${i < 9 ? ' is-done' : ''}${i === 9 ? ' is-current' : ''}`} />
            ))}
          </div>
          <div className="cmp-rows">
            {[
              { label: b || 'Role-based access', tag: 'Verified' },
              { label: c || 'Document management', tag: 'Automated' },
              { label: d || 'Approval workflows', tag: 'Multi-level' }
            ].map(item => (
              <span className="cmp-row" key={item.label}>
                <span className="cmp-dot" />
                <span className="cmp-label">{item.label}</span>
                <span className="cmp-status">{item.tag}</span>
              </span>
            ))}
          </div>
        </div>
      );

    case 'icms':
      return (
        <div className="cmp cmp-gauge">
          <div className="cmp-dial-panel">
            <svg className="cmp-dial" viewBox="0 0 120 72" aria-hidden="true">
              <path className="cmp-dial-track" d="M12 62a48 48 0 0 1 96 0" />
              <path className="cmp-dial-fill" d="M12 62a48 48 0 0 1 80-35" />
              <circle className="cmp-dial-hub" cx="60" cy="62" r="4" />
            </svg>
            <span className="cmp-pill">{a}</span>
          </div>
          <div className="cmp-rows">
            {[
              { label: b, tag: 'Scheduled' },
              { label: c, tag: 'Monitored' },
              { label: d || 'Audit reporting', tag: 'Ready' }
            ].map(item => (
              <span className="cmp-row" key={item.label}>
                <span className="cmp-dot" />
                <span className="cmp-label">{item.label}</span>
                <span className="cmp-status">{item.tag}</span>
              </span>
            ))}
          </div>
        </div>
      );

    case 'inventory':
    default:
      return (
        <div className="cmp cmp-stock">
          <div className="cmp-chart-box">
            <span className="cmp-threshold" aria-hidden="true">
              <span>Reorder alert</span>
            </span>
            <div className="cmp-bars">
              {[66, 86, 44, 74, 24, 90, 58, 28].map((h, i) => (
                <span key={i} className={`cmp-bar${h < 32 ? ' is-low' : ''}`} style={{ height: `${h}%` }} />
              ))}
            </div>
          </div>
          <div className="cmp-checkout">
            <span className="cmp-label">{b}</span>
            <span className="cmp-pill">{a}</span>
          </div>
        </div>
      );
  }
}

// Project preview: a real screenshot when `project.image` is provided, otherwise a
// domain-authentic illustrated app window built from the project's own modules.
export default function ProjectPreview({ project, variant = 'card' }) {
  const [imageFailed, setImageFailed] = useState(false);
  const rootRef = useRef(null);
  const reduced = useReducedMotion();
  const showImage = Boolean(project.image && !imageFailed);
  const meta = PREVIEW_META[project.tone] || PREVIEW_META.platform;

  const onPointerMove = event => {
    if (reduced || event.pointerType !== 'mouse' || !rootRef.current) return;
    const rect = rootRef.current.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    const ry = (px - 0.5) * 4.5;
    const rx = (0.5 - py) * 3.5;
    rootRef.current.style.setProperty('--rx', `${rx.toFixed(2)}deg`);
    rootRef.current.style.setProperty('--ry', `${ry.toFixed(2)}deg`);
    rootRef.current.style.setProperty('--sx', `${(px * 100).toFixed(1)}%`);
    rootRef.current.style.setProperty('--sy', `${(py * 100).toFixed(1)}%`);
  };

  const onPointerLeave = () => {
    if (!rootRef.current) return;
    rootRef.current.style.setProperty('--rx', '0deg');
    rootRef.current.style.setProperty('--ry', '0deg');
  };

  return (
    <div
      ref={rootRef}
      className={`pp pp--${variant}${showImage ? ' pp--image' : ''}`}
      data-tone={project.tone}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      <div className="pp-backdrop" aria-hidden="true" />
      <div className="pp-window" role="img" aria-label={`${project.title} interface preview`}>
        <div className="pp-bar" aria-hidden="true">
          <span className="pp-dots">
            <i />
            <i />
            <i />
          </span>
          <span className="pp-url">
            <span className="pp-url-dot" />
            {project.windowLabel}
          </span>
          <span className="pp-status">{meta.status}</span>
        </div>

        {showImage ? (
          <div className="pp-shot">
            <img
              className="pp-image"
              src={project.image}
              alt=""
              loading="lazy"
              decoding="async"
              width="1280"
              height="800"
              onError={() => setImageFailed(true)}
            />
          </div>
        ) : (
          <div className="pp-body" aria-hidden="true">
            <div className="pp-side">
              <div className="pp-app-id">
                <ProjectGlyph tone={project.tone} size="sm" />
                <div>
                  <span className="pp-app-name">{project.title}</span>
                  <span className="pp-app-sub">{project.context}</span>
                </div>
              </div>
              <ul className="pp-nav">
                {meta.nav.map((item, i) => (
                  <li key={item} className={i === 0 ? 'is-active' : undefined}>
                    <span className="pp-nav-dot" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pp-main">
              <div className="pp-head">
                <span className="pp-head-title">{meta.headerTitle}</span>
                <span className="pp-head-tag">{meta.headerTag}</span>
              </div>
              <Composition project={project} />
            </div>
          </div>
        )}
        <div className="pp-sheen" aria-hidden="true" />
      </div>
    </div>
  );
}
