import React, { useId, useRef, useState } from 'react';
import useReducedMotion from '../../hooks/useReducedMotion.js';

// Animated app-icon glyphs (one per project), drawn on a 32×32 grid.
export const projectGlyphs = {
  ecommerce: (
    <>
      <path d="M8.5 12h15l-1.3 12.6a2.2 2.2 0 0 1-2.2 2H12a2.2 2.2 0 0 1-2.2-2Z" />
      <path d="M12.5 12v-1.8a3.5 3.5 0 0 1 7 0V12" />
      <path className="pv-leaf pv-fill" d="M16 23.6c-3.3-.9-4.5-4.4-2.2-7.6 3.1.9 4.2 4.4 2.2 7.6Z" />
      <path className="pv-spark pv-accent" d="M26 4.2v3.6M24.2 6h3.6" />
    </>
  ),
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
  icms: (
    <>
      <path d="M6 22a10 10 0 0 1 20 0" />
      <path d="M8.9 14.9l1.4 1.4M16 12v2M23.1 14.9l-1.4 1.4" opacity="0.75" />
      <path className="pv-needle" d="M16 22l5-6" />
      <circle className="pv-fill" cx="16" cy="22" r="2.1" />
      <path d="M10 26.5h12" opacity="0.7" />
    </>
  ),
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
    headerTitle: 'Storefront & Checkout',
    nav: ['Catalogue', 'Checkout', 'Inventory', 'GST']
  },
  platform: {
    headerTitle: 'Distribution & Field Sales',
    nav: ['Distribution', 'Beat Routes', 'DSR', 'Tally ERP']
  },
  aarambh: {
    headerTitle: '16-Step Digital Onboarding',
    nav: ['Registration', 'Approvals', '22 HR Docs', 'Access']
  },
  icms: {
    headerTitle: 'Calibration & Maintenance',
    nav: ['Schedule', 'Calibration', 'Deviations', 'Audit']
  },
  inventory: {
    headerTitle: 'Real-Time Stock Visibility',
    nav: ['Live Stock', 'Alerts', 'Dashboards', 'Thresholds']
  }
};

function Composition({ project }) {
  const [a, b, c, d] = project.features;
  switch (project.tone) {
    case 'ecommerce':
      return (
        <div className="cmp cmp-shop">
          <div className="cmp-products">
            {['Spices', 'Makhana', 'Dry Fruits', 'Herbal'].map(item => (
              <span className="cmp-product" key={item}>
                <span className="cmp-product-img" />
                <span className="cmp-product-name">{item}</span>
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
          <div className="cmp-map-card">
            <svg className="cmp-map" viewBox="0 0 240 86" preserveAspectRatio="none" aria-hidden="true">
              <path className="cmp-map-grid" d="M0 24H240 M0 56H240 M60 0V86 M120 0V86 M180 0V86" />
              <path className="cmp-map-route" d="M16 70 C 58 70, 58 24, 108 32 S 164 66, 222 16" />
              <circle className="cmp-map-node" cx="16" cy="70" r="3.5" />
              <circle className="cmp-map-node" cx="108" cy="32" r="3.5" />
              <circle className="cmp-map-node cmp-map-node--end" cx="222" cy="16" r="4.5" />
            </svg>
          </div>
          <div className="cmp-rows">
            {[a, c, d].filter(Boolean).map(label => (
              <span className="cmp-row" key={label}>
                <span className="cmp-dot" />
                <span className="cmp-label">{label}</span>
              </span>
            ))}
          </div>
        </div>
      );

    case 'aarambh':
      return (
        <div className="cmp cmp-steps">
          <div className="cmp-stepper">
            {Array.from({ length: 16 }, (_, i) => (
              <span key={i} className={`cmp-step${i < 9 ? ' is-done' : ''}${i === 9 ? ' is-current' : ''}`} />
            ))}
          </div>
          <div className="cmp-rows">
            {[b, c, d].filter(Boolean).map(label => (
              <span className="cmp-row" key={label}>
                <span className="cmp-dot" />
                <span className="cmp-label">{label}</span>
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
              <circle className="cmp-dial-hub" cx="60" cy="62" r="3.5" />
            </svg>
          </div>
          <div className="cmp-rows">
            {[b, c, d].filter(Boolean).map(label => (
              <span className="cmp-row" key={label}>
                <span className="cmp-dot" />
                <span className="cmp-label">{label}</span>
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
            <span className="cmp-threshold" aria-hidden="true" />
            <div className="cmp-bars">
              {[66, 86, 44, 74, 24, 90, 58, 28].map((h, i) => (
                <span key={i} className={`cmp-bar${h < 32 ? ' is-low' : ''}`} style={{ height: `${h}%` }} />
              ))}
            </div>
          </div>
          <span className="cmp-label">{a} · {b}</span>
        </div>
      );
  }
}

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
    const ry = (px - 0.5) * 4;
    const rx = (0.5 - py) * 3;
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
          <span className="pp-url">{project.windowLabel}</span>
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
              <ProjectGlyph tone={project.tone} size="sm" />
              <ul className="pp-nav">
                {meta.nav.map((item, i) => (
                  <li key={item} className={i === 0 ? 'is-active' : undefined}>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pp-main">
              <div className="pp-head">
                <span className="pp-head-title">{meta.headerTitle}</span>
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
