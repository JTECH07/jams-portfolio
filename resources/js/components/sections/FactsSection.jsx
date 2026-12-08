import React from 'react';
import useLanguage from '../../useLanguage';

const FactChart = ({ type, value, label }) => {
  if (type === 'ring') {
    const circumference = 2 * Math.PI * 42;
    const offset = circumference * (1 - value / 100);

    return (
      <svg className="fact-chart fact-chart-ring" viewBox="0 0 100 100" role="img" aria-label={label}>
        <circle className="fact-chart-track" cx="50" cy="50" r="42" />
        <circle
          className="fact-chart-ring-value"
          cx="50"
          cy="50"
          r="42"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
      </svg>
    );
  }

  if (type === 'bars') {
    return (
      <svg className="fact-chart fact-chart-bars" viewBox="0 0 160 72" role="img" aria-label={label}>
        {[38, 52, 44, 64, 58, 72].map((height, index) => (
          <rect
            className="fact-chart-bar"
            key={height}
            x={10 + index * 25}
            y={68 - height * 0.72}
            width="10"
            height={height * 0.72}
            rx="5"
          />
        ))}
      </svg>
    );
  }

  if (type === 'spark') {
    return (
      <svg className="fact-chart fact-chart-spark" viewBox="0 0 160 72" role="img" aria-label={label}>
        <path className="fact-chart-spark-fill" d="M4 58 L4 48 L30 52 L56 38 L82 43 L108 24 L134 30 L156 12 L156 58 Z" />
        <polyline className="fact-chart-line" points="4,48 30,52 56,38 82,43 108,24 134,30 156,12" />
        {[['4', '48'], ['30', '52'], ['56', '38'], ['82', '43'], ['108', '24'], ['134', '30'], ['156', '12']].map(([cx, cy]) => (
          <circle className="fact-chart-dot" key={`${cx}-${cy}`} cx={cx} cy={cy} r="3.5" />
        ))}
      </svg>
    );
  }

  return (
    <svg className="fact-chart fact-chart-years" viewBox="0 0 160 72" role="img" aria-label={label}>
      <line className="fact-chart-year-line" x1="10" y1="36" x2="150" y2="36" />
      {[10, 57, 104, 150].map((cx, index) => (
        <g className="fact-chart-year-point" key={cx}>
          <circle cx={cx} cy="36" r={index === 3 ? 7 : 5} />
          {index === 3 && <circle className="fact-chart-year-pulse" cx={cx} cy="36" r="13" />}
        </g>
      ))}
    </svg>
  );
};

const facts = [
  {
    value: 15,
    suffix: '+',
    chart: 'bars',
    label: { fr: 'Projets réalisés', en: 'Projects delivered' },
    context: { fr: 'Des idées transformées en produits.', en: 'Ideas turned into real products.' },
  },
  {
    value: 98,
    suffix: '%',
    chart: 'ring',
    label: { fr: 'Clients satisfaits', en: 'Client satisfaction' },
    context: { fr: 'Une collaboration pensée pour durer.', en: 'A collaboration built to last.' },
  },
  {
    value: 12,
    suffix: '+',
    chart: 'spark',
    label: { fr: 'Technologies maîtrisées', en: 'Technologies mastered' },
    context: { fr: 'Le bon outil pour chaque défi.', en: 'The right tool for every challenge.' },
  },
  {
    value: 3,
    suffix: '+',
    chart: 'years',
    label: { fr: "Années d'expérience", en: 'Years of experience' },
    context: { fr: 'Apprendre, construire, progresser.', en: 'Learning, building, improving.' },
  },
];

export default function FactsSection() {
  const isEnglish = useLanguage() === 'en';

  return (
    <section className="section facts-section" id="facts">
      <div className="facts-orbit facts-orbit-one" aria-hidden="true" />
      <div className="facts-orbit facts-orbit-two" aria-hidden="true" />
      <div className="wrap facts-wrap">
        <header className="facts-header">
          <div className="facts-title-mask">
            <h2 className="facts-title">
              {isEnglish ? <>Impact, in<br /><em>numbers.</em></> : <>En quelques<br /><em>chiffres.</em></>}
            </h2>
          </div>
          <div className="facts-heading-meta">
            <p className="facts-eyebrow">
              <span className="facts-eyebrow-dot" />
              {isEnglish ? 'The work, measured' : 'Le travail, en perspective'}
            </p>
            <p className="facts-description">
              {isEnglish
                ? 'A few meaningful markers behind every digital experience.'
                : 'Quelques repères concrets derrière chaque expérience numérique.'}
            </p>
          </div>
        </header>
        <div className="facts-divider" />
        <div className="facts facts-4">
          {facts.map((fact, index) => (
            <article className="fact fact-big" key={fact.label.fr}>
              <span className="fact-card-rule" aria-hidden="true" />
              {index > 0 && <span className="fact-card-divider" aria-hidden="true" />}
              <span className="fact-index">{String(index + 1).padStart(2, '0')}</span>
              <FactChart
                type={fact.chart}
                value={fact.value}
                label={fact.label[isEnglish ? 'en' : 'fr']}
              />
              <div className="fact-number">
                <span className="fact-number-value" data-target={fact.value}>0</span>
                <span className="fact-number-suffix">{fact.suffix}</span>
              </div>
              <p className="fact-label">{fact.label[isEnglish ? 'en' : 'fr']}</p>
              <p className="fact-context">{fact.context[isEnglish ? 'en' : 'fr']}</p>
            </article>
          ))}
        </div>
        <div className="facts-footer">
          <span>{isEnglish ? 'Independent developer · Porto-Novo, Benin' : 'Développeur indépendant · Porto-Novo, Bénin'}</span>
          <span>06°29′N — 02°37′E</span>
        </div>
      </div>
    </section>
  );
}
