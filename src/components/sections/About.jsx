import React from 'react';
import { about } from '../../data/portfolio.js';
import SectionHeader from '../ui/SectionHeader.jsx';
import { Reveal, RevealItem } from '../ui/Reveal.jsx';
import { trackSpotlight } from '../../hooks/spotlight.js';

export default function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="container">
        <SectionHeader index="01" eyebrow="About" id="about-title" title={<>Practical software for <em>real</em> operational problems.</>} />

        <div className="about-grid">
          <div className="about-main">
            <Reveal as="p" blur className="about-statement">
              {about.statement}
            </Reveal>

            <Reveal className="about-copy">
              {about.paragraphs.map(p => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </Reveal>
          </div>

          <aside className="about-aside">
            <Reveal className="card info-card spotlight" onPointerMove={trackSpotlight}>
              <h3 className="info-title">Focus areas</h3>
              <ul className="chip-list">
                {about.interests.map(item => (
                  <li key={item} className="chip">
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          </aside>
        </div>

        <Reveal as="ul" stagger className="philosophy" aria-label="Development philosophy">
          {about.philosophy.map((item, i) => (
            <RevealItem as="li" key={item.title} className="card philosophy-card spotlight" onPointerMove={trackSpotlight}>
              <span className="philosophy-index">0{i + 1}</span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </div>
            </RevealItem>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
