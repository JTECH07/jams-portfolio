import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import useLanguage from '../../useLanguage';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    num: '01',
    year: '2025',
    category: { fr: 'Plateforme web', en: 'Web platform' },
    img: '/images/gwb.png',
    alt: 'Green World Builders',
    tags: ['MySQL', 'PHP'],
    title: 'Green World Builders',
    desc: {
      fr: 'Plateforme web avec gestion de produits, commandes et tableau de bord analytique.',
      en: 'A web platform for managing products, orders, and analytics.',
    },
  },
  {
    num: '02',
    year: '2025',
    category: { fr: 'Intelligence artificielle', en: 'Artificial intelligence' },
    img: '/images/recognize_face.webp',
    alt: { fr: 'Projet de reconnaissance faciale', en: 'Facial recognition project' },
    tags: ['Python', 'OpenCV', 'ML'],
    title: { fr: 'Reconnaissance faciale', en: 'Facial recognition' },
    desc: {
      fr: "Vision par ordinateur pour une vérification d'identité sécurisée.",
      en: 'Computer vision for secure identity verification.',
    },
  },
  {
    num: '03',
    year: '2025',
    category: { fr: 'E-commerce', en: 'E-commerce' },
    img: '/images/agrimarket.png',
    alt: 'Agrimarket',
    tags: ['PHP', 'MySQL'],
    title: 'Agrimarket',
    desc: {
      fr: 'Une place de marché qui connecte les producteurs agricoles aux restaurants.',
      en: 'A marketplace connecting agricultural producers with restaurants.',
    },
  },
  {
    num: '04',
    year: '2025',
    category: { fr: 'Application mobile', en: 'Mobile application' },
    img: '/images/uatm-paiements.png',
    alt: { fr: 'Application mobile de gestion scolaire', en: 'School management mobile app' },
    tags: ['Dart', 'Flutter', 'Firebase'],
    title: { fr: 'App mobile scolaire', en: 'School management app' },
    desc: {
      fr: 'Une application mobile pour simplifier les paiements et inscriptions étudiantes.',
      en: 'A mobile app that simplifies student payments and enrollment.',
    },
  },
];

const localized = (value, language) => (
  typeof value === 'string' ? value : value[language]
);

export default function ProjectsSection() {
  const language = useLanguage();
  const isEnglish = language === 'en';
  const sectionRef = useRef(null);
  const exitStageRef = useRef(null);
  const cursorRef = useRef(null);
  const progressRef = useRef(null);
  const counterRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    const previousSection = section.previousElementSibling;
    const servicesSection = section.parentElement?.querySelector('.services-section')
      ?? section.nextElementSibling;
    const depthShade = previousSection?.querySelector('.projects-depth-shade');
    const exitStage = exitStageRef.current;

    const cards = gsap.utils.toArray('.project-card-editorial', section);
    const cursor = cursorRef.current;
    const progressBar = progressRef.current;
    const counter = counterRef.current;
    const mm = gsap.matchMedia();
    const cleanups = [];
    const cursorX = cursor ? gsap.quickTo(cursor, 'x', { duration: 0.32, ease: 'power3.out' }) : null;
    const cursorY = cursor ? gsap.quickTo(cursor, 'y', { duration: 0.32, ease: 'power3.out' }) : null;
    let activeIndex = -1;

    if (cursor) gsap.set(cursor, { xPercent: -50, yPercent: -50, autoAlpha: 0, scale: 0.7 });

    mm.add(
      {
        desktop: '(min-width: 769px) and (prefers-reduced-motion: no-preference)',
        mobile: '(max-width: 768px) and (prefers-reduced-motion: no-preference)',
        reducedMotion: '(prefers-reduced-motion: reduce)',
      },
      (context) => {
        const { desktop, mobile } = context.conditions;
        const sectionTransition = {
          trigger: section,
          start: 'top bottom',
          end: 'top top',
          scrub: true,
        };

        if (desktop) {
          if (previousSection) {
            gsap.fromTo(previousSection, { scale: 1 }, {
              scale: 0.95,
              ease: 'none',
              scrollTrigger: sectionTransition,
            });
          }
          if (depthShade) {
            gsap.fromTo(depthShade, { opacity: 0 }, {
              opacity: 0.42,
              ease: 'none',
              scrollTrigger: sectionTransition,
            });
          }
          gsap.fromTo(section, {
            borderTopLeftRadius: 40,
            borderTopRightRadius: 40,
          }, {
            borderTopLeftRadius: 0,
            borderTopRightRadius: 0,
            ease: 'none',
            scrollTrigger: sectionTransition,
          });

          cards.forEach((card, index) => {
            gsap.fromTo(card, {
              y: 48,
              scale: 0.965,
              transformOrigin: 'center top',
            }, {
              y: 0,
              scale: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: card,
                start: 'top bottom',
                end: 'top 38%',
                scrub: true,
              },
            });
            gsap.fromTo(card.querySelector('.project-image-parallax'), {
              yPercent: -4,
            }, {
              yPercent: 4,
              ease: 'none',
              scrollTrigger: {
                trigger: card,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            });

            const enter = () => {
              gsap.to(cursor, { autoAlpha: 1, scale: 1, duration: 0.25, overwrite: true });
            };
            const leave = () => {
              gsap.to(cursor, { autoAlpha: 0, scale: 0.7, duration: 0.2, overwrite: true });
            };
            const move = (event) => {
              cursorX?.(event.clientX);
              cursorY?.(event.clientY);
            };

            card.addEventListener('pointerenter', enter);
            card.addEventListener('pointerleave', leave);
            card.addEventListener('pointermove', move);
            cleanups.push(() => {
              card.removeEventListener('pointerenter', enter);
              card.removeEventListener('pointerleave', leave);
              card.removeEventListener('pointermove', move);
            });
            card.style.setProperty('--stack-index', index);
          });
        } else if (mobile) {
          gsap.set(section, { borderTopLeftRadius: 0, borderTopRightRadius: 0 });
          gsap.fromTo(cards, { y: 32, autoAlpha: 0 }, {
            y: 0,
            autoAlpha: 1,
            duration: 0.7,
            stagger: 0.12,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 75%',
              once: true,
            },
          });
        } else {
          gsap.set(section, { borderTopLeftRadius: 0, borderTopRightRadius: 0 });
          gsap.set(cards, { y: 0, autoAlpha: 1 });
          gsap.set(section.querySelectorAll('.projects-title-line'), { yPercent: 0 });
          if (progressBar) gsap.set(progressBar, { scaleX: 0 });
        }

        if (desktop || mobile) {
          gsap.fromTo(section.querySelectorAll('.projects-title-line'), { yPercent: 110 }, {
            yPercent: 0,
            duration: 0.9,
            stagger: 0.12,
            ease: 'power4.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 78%',
              once: true,
            },
          });
        }

        if ((desktop || mobile) && exitStage && servicesSection) {
          const exitTimeline = gsap.timeline({
            scrollTrigger: {
              trigger: exitStage,
              start: 'top top',
              end: desktop ? '+=100%' : '+=72%',
              scrub: true,
              pin: exitStage,
              pinSpacing: false,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          });

          exitTimeline
            .fromTo(exitStage, {
              xPercent: 0,
              scale: 1,
              autoAlpha: 1,
            }, {
              xPercent: -100,
              scale: 0.96,
              autoAlpha: 0.9,
              ease: 'none',
            }, 0)
            .fromTo(servicesSection, {
              clipPath: 'inset(0% 0% 0% 100%)',
              xPercent: desktop ? 5 : 3,
            }, {
              clipPath: 'inset(0% 0% 0% 0%)',
              xPercent: 0,
              ease: 'none',
            }, 0);
        } else if (servicesSection) {
          gsap.set(servicesSection, { clearProps: 'clipPath,transform' });
        }

        ScrollTrigger.create({
          trigger: section,
          start: 'top top',
          end: 'bottom bottom',
          onUpdate: (self) => {
            const nextIndex = Math.min(
              projects.length - 1,
              Math.floor(self.progress * projects.length),
            );
            if (nextIndex !== activeIndex && counter) {
              activeIndex = nextIndex;
              counter.textContent = `${String(nextIndex + 1).padStart(2, '0')} / ${String(projects.length).padStart(2, '0')}`;
            }
            if (progressBar) gsap.set(progressBar, { scaleX: self.progress });
          },
        });

        return () => {
          cleanups.forEach((cleanup) => cleanup());
          cleanups.length = 0;
        };
      },
      section,
    );

    ScrollTrigger.refresh();

    return () => {
      cleanups.forEach((cleanup) => cleanup());
      mm.revert();
    };
  }, []);

  return (
    <section className="section projects-preview projects-transition" id="projects" ref={sectionRef}>
      <div className="wrap">
        <header className="projects-header">
          <div className="projects-heading-copy">
            <p className="eyebrow">
              <span className="eyebrow-line" />
              {isEnglish ? 'Selected work' : 'Projets sélectionnés'}
            </p>
            <h2 className="projects-heading">
              <span className="projects-title-mask">
                <span className="projects-title-line">
                  {isEnglish ? 'Ideas, made' : 'Des idées, devenues'}
                </span>
              </span>
              <span className="projects-title-mask">
                <span className="projects-title-line projects-title-accent">
                  {isEnglish ? 'real.' : 'réalité.'}
                </span>
              </span>
            </h2>
          </div>
          <div className="projects-progress" aria-live="polite">
            <span className="projects-progress-count" ref={counterRef}>
              01 / {String(projects.length).padStart(2, '0')}
            </span>
            <span className="projects-progress-track" aria-hidden="true">
              <span className="projects-progress-fill" ref={progressRef} />
            </span>
            <span className="projects-progress-label">
              {isEnglish ? 'Scroll to explore' : 'Défiler pour explorer'}
            </span>
          </div>
        </header>

        <div className="projects-stack">
          {projects.map((project) => {
            const title = localized(project.title, language);
            return (
              <article className="project-card-editorial" key={project.num}>
                <div className="project-card-copy">
                  <div className="project-card-meta">
                    <span className="project-card-index">{project.num}</span>
                    <span>{localized(project.category, language)}</span>
                    <span>{project.year}</span>
                  </div>
                  <h3 className="project-card-title">{title}</h3>
                  <p className="project-card-description">
                    {localized(project.desc, language)}
                  </p>
                  <ul className="project-card-tags" aria-label={isEnglish ? 'Technologies' : 'Technologies'}>
                    {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
                  </ul>
                  <a
                    className="project-card-link"
                    href="/projets"
                    aria-label={isEnglish ? `Explore ${title}` : `Découvrir ${title}`}
                  >
                    {isEnglish ? 'Explore project' : 'Découvrir le projet'}
                    <i className="bi bi-arrow-up-right" aria-hidden="true" />
                  </a>
                </div>
                <figure className="project-card-visual">
                  <div className="project-image-parallax">
                    <img
                      className="project-image-zoom"
                      src={project.img}
                      alt={localized(project.alt, language)}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <figcaption className="project-image-caption">
                    <span>{project.num}</span>
                    <span>{title}</span>
                  </figcaption>
                </figure>
              </article>
            );
          })}
        </div>

        <div className="projects-footer">
          <p>{isEnglish ? 'A closer look at the complete portfolio' : 'Découvrez le portfolio complet'}</p>
          <a className="projects-all-link" href="/projets">
            {isEnglish ? 'View all projects' : 'Voir tous les projets'}
            <i className="bi bi-arrow-right" aria-hidden="true" />
          </a>
        </div>
      </div>
      <div className="projects-exit-stage" ref={exitStageRef}>
        <div className="projects-exit-glow" aria-hidden="true" />
        <div className="projects-exit-copy">
          <p className="projects-exit-kicker">
            <span className="projects-exit-line" />
            {isEnglish ? 'The next chapter' : 'Le prochain chapitre'}
          </p>
          <h2>{isEnglish ? 'Built around your next big idea.' : 'Conçu autour de votre prochaine idée.'}</h2>
          <span className="projects-exit-next">
            {isEnglish ? '01 — Services' : '01 — Services'}
            <i className="bi bi-arrow-down-right" aria-hidden="true" />
          </span>
        </div>
        <span className="projects-exit-index" aria-hidden="true">01 / 02</span>
      </div>
      <div className="projects-cursor" ref={cursorRef} aria-hidden="true">
        <span>{isEnglish ? 'View' : 'Voir'}</span>
        <i className="bi bi-arrow-up-right" />
      </div>
    </section>
  );
}
