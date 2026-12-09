import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import useLanguage from '../../useLanguage';

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    icon: 'bi-globe2',
    title: { fr: 'Développement web', en: 'Web development' },
    description: {
      fr: 'Des expériences web rapides et évolutives, pensées pour vos utilisateurs et vos objectifs.',
      en: 'Fast, scalable web experiences designed around your users and business goals.',
    },
    deliverables: {
      fr: ['Sites vitrines', 'E-commerce', 'Applications web', 'API & intégrations'],
      en: ['Showcase websites', 'E-commerce', 'Web applications', 'APIs & integrations'],
    },
    image: '/images/Site Stats-cuate.svg',
    href: '/services',
  },
  {
    icon: 'bi-phone',
    title: { fr: 'Applications mobiles', en: 'Mobile applications' },
    description: {
      fr: 'Des applications iOS et Android intuitives, conçues pour rester fluides au quotidien.',
      en: 'Intuitive iOS and Android apps built to feel effortless in everyday use.',
    },
    deliverables: {
      fr: ['Flutter', 'iOS & Android', 'Prototypage', 'Publication'],
      en: ['Flutter', 'iOS & Android', 'Prototyping', 'App publishing'],
    },
    image: '/images/Course app.gif',
    href: '/services',
  },
  {
    icon: 'bi-bezier2',
    title: { fr: 'Design UI/UX', en: 'UI/UX design' },
    description: {
      fr: 'Des interfaces claires et cohérentes qui transforment les parcours complexes en gestes simples.',
      en: 'Clear, cohesive interfaces that turn complex journeys into simple interactions.',
    },
    deliverables: {
      fr: ['Recherche UX', 'Wireframes', 'Design system', 'Prototypes'],
      en: ['UX research', 'Wireframes', 'Design systems', 'Prototypes'],
    },
    image: '/images/Website Creator.gif',
    href: '/services',
  },
  {
    icon: 'bi-cpu',
    title: { fr: 'IA & automatisation', en: 'AI & automation' },
    description: {
      fr: 'Des outils intelligents et des workflows automatisés pour gagner du temps sans perdre le contrôle.',
      en: 'Smart tools and automated workflows that save time without losing control.',
    },
    deliverables: {
      fr: ['Intégration IA', 'Automatisation', 'Assistants', 'Analyse de données'],
      en: ['AI integration', 'Workflow automation', 'Assistants', 'Data analysis'],
    },
    image: '/images/artificial-intelligence-animate.svg',
    href: '/services',
  },
];

export default function ServicesSection() {
  const isEnglish = useLanguage() === 'en';
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const dividerRef = useRef(null);
  const listRef = useRef(null);
  const [activeService, setActiveService] = useState(null);

  useEffect(() => {
    const section = sectionRef.current;
    const title = titleRef.current;
    const divider = dividerRef.current;
    const list = listRef.current;
    if (!section || !title || !divider || !list) return undefined;

    const rows = gsap.utils.toArray('.service-row', list);
    const media = gsap.matchMedia();

    media.add(
      {
        motion: '(prefers-reduced-motion: no-preference)',
        reducedMotion: '(prefers-reduced-motion: reduce)',
      },
      ({ conditions }) => {
        if (conditions.reducedMotion) {
          gsap.set([title, divider, ...rows], { clearProps: 'all' });
          return undefined;
        }

        gsap.fromTo(title, { yPercent: 110 }, {
          yPercent: 0,
          duration: 0.9,
          ease: 'power4.out',
          scrollTrigger: { trigger: section, start: 'top 76%', once: true },
        });
        gsap.fromTo(divider, { scaleX: 0 }, {
          scaleX: 1,
          duration: 0.9,
          ease: 'power3.inOut',
          scrollTrigger: { trigger: section, start: 'top 70%', once: true },
        });
        gsap.fromTo(rows, { y: 38, autoAlpha: 0 }, {
          y: 0,
          autoAlpha: 1,
          duration: 0.72,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: { trigger: list, start: 'top 78%', once: true },
        });

        return undefined;
      },
      section,
    );

    ScrollTrigger.refresh();
    return () => media.revert();
  }, []);

  const resetActive = (event) => {
    if (!event.currentTarget.contains(event.relatedTarget)) setActiveService(null);
  };

  return (
    <section className="section services-section" id="services" ref={sectionRef}>
      <div className="services-orbit services-orbit-one" aria-hidden="true" />
      <div className="services-orbit services-orbit-two" aria-hidden="true" />
      <div className="wrap services-layout">
        <header className="services-intro">
          <p className="services-eyebrow">
            <span className="services-eyebrow-dot" />
            {isEnglish ? 'Capabilities / 01—04' : 'Expertises / 01—04'}
          </p>
          <div className="services-title-mask">
            <h2 className="services-title" ref={titleRef}>
              {isEnglish ? <>A good idea<br /><em>deserves more.</em></> : <>Une bonne idée<br /><em>mérite mieux.</em></>}
            </h2>
          </div>
          <div className="services-divider" ref={dividerRef} />
          <p className="services-intro-copy">
            {isEnglish
              ? 'From the first sketch to the final launch, I bring design and technology together to make useful things feel exceptional.'
              : "Du premier croquis au lancement, je réunis design et technologie pour rendre l'utile exceptionnel."}
          </p>
          <a className="services-contact-link" href="/contact">
            {isEnglish ? 'Let’s talk about your project' : 'Parlons de votre projet'}
            <i className="bi bi-arrow-up-right" aria-hidden="true" />
          </a>
          <span className="services-section-index" aria-hidden="true">01 — 04</span>
        </header>

        <div className={`services-list${activeService !== null ? ' has-active' : ''}`} ref={listRef}>
          {services.map((service, index) => {
            const title = service.title[isEnglish ? 'en' : 'fr'];
            return (
              <a
                className={`service-row${activeService === index ? ' is-active' : ''}`}
                href={service.href}
                key={service.title.fr}
                onPointerEnter={() => setActiveService(index)}
                onPointerLeave={resetActive}
                onFocus={() => setActiveService(index)}
                onBlur={resetActive}
              >
                <span className="service-row-number">{String(index + 1).padStart(2, '0')}</span>
                <div className="service-row-main">
                  <div className="service-row-heading">
                    <i className={`bi ${service.icon}`} aria-hidden="true" />
                    <h3>{title}</h3>
                  </div>
                  <p className="service-row-description">
                    {service.description[isEnglish ? 'en' : 'fr']}
                  </p>
                  <ul className="service-deliverables" aria-label={isEnglish ? 'Deliverables' : 'Prestations'}>
                    {service.deliverables[isEnglish ? 'en' : 'fr'].map((deliverable) => (
                      <li key={deliverable}>{deliverable}</li>
                    ))}
                  </ul>
                </div>
                <span className="service-row-preview" aria-hidden="true">
                  <img src={service.image} alt="" loading="eager" decoding="async" />
                </span>
                <span className="service-row-arrow" aria-hidden="true">
                  <i className="bi bi-arrow-up-right" />
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
