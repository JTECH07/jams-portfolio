import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'motion/react';
import ScrollReveal from '../ui/ScrollReveal';
import TextReveal from '../ui/TextReveal';
import ParallaxImage from '../ui/ParallaxImage';
import useLanguage from '../../useLanguage';

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    num: '01',
    icon: 'bi-lightning-charge-fill',
    title: 'Livraison rapide',
    desc: 'Des délais clairs définis dès le départ. Vous recevez des mises à jour régulières et savez toujours où en est votre projet.',
    stat: '98%',
    statLabel: 'livré à temps',
  },
  {
    num: '02',
    icon: 'bi-phone-fill',
    title: 'Mobile-first',
    desc: 'Chaque interface est conçue d\'abord pour le mobile, puis adaptée au desktop. Votre site sera parfait partout.',
    stat: '60%',
    statLabel: 'du trafic est mobile',
  },
  {
    num: '03',
    icon: 'bi-shield-check',
    title: 'Code sécurisé',
    desc: 'Bonnes pratiques OWASP, validation des inputs, protection des données. La sécurité n\'est pas une option.',
    stat: '100%',
    statLabel: 'code audité',
  },
  {
    num: '04',
    icon: 'bi-people-fill',
    title: 'Communication claire',
    desc: 'Pas de jargon inutile. Je vous explique chaque décision technique en termes simples et reste disponible en continu.',
    stat: '24h',
    statLabel: 'temps de réponse',
  },
];

export default function ValueSection() {
  const isEnglish = useLanguage() === 'en';
  const sectionRef = useRef(null);
  const displayedFeatures = isEnglish
    ? [
      { ...features[0], title: 'Fast delivery', desc: 'Clear timelines from day one. You receive regular updates and always know where your project stands.', statLabel: 'delivered on time' },
      { ...features[1], title: 'Mobile-first', desc: 'Every interface starts with mobile, then scales up for desktop. Your site works beautifully everywhere.', statLabel: 'of traffic is mobile' },
      { ...features[2], title: 'Secure code', desc: 'OWASP practices, input validation and data protection. Security is never optional.', statLabel: 'audited code' },
      { ...features[3], title: 'Clear communication', desc: 'No unnecessary jargon. I explain technical decisions in plain language and stay available throughout.', statLabel: 'response time' },
    ]
    : features;

  useEffect(() => {
    const section = sectionRef.current;
    const stats = document.querySelector('.facts-section');
    if (!section || !stats) return undefined;

    const media = gsap.matchMedia();
    media.add(
      {
        desktop: '(min-width: 769px) and (prefers-reduced-motion: no-preference)',
        mobile: '(max-width: 768px) and (prefers-reduced-motion: no-preference)',
        reduced: '(prefers-reduced-motion: reduce)',
      },
      ({ conditions }) => {
        if (conditions.reduced) {
          gsap.set([stats, section], { clearProps: 'transform,opacity,clipPath,filter' });
          return undefined;
        }

        const header = section.querySelector('.value-header');
        const cards = gsap.utils.toArray('.value-feature-card', section);

        if (conditions.mobile) {
          gsap.fromTo([header, ...cards], { y: 36, autoAlpha: 0 }, {
            y: 0,
            autoAlpha: 1,
            duration: 0.8,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 82%',
              once: true,
            },
          });
          return undefined;
        }

        gsap.set(stats, { xPercent: 0, x: 0, y: 0, scale: 1, filter: 'brightness(1)', borderRadius: 0 });

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: stats,
            start: 'top top',
            endTrigger: section,
            end: 'top top',
            scrub: 1,
            pin: stats,
            pinSpacing: false,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        timeline
          .fromTo(stats, { scale: 1, y: 0, borderRadius: 0, filter: 'brightness(1)' }, {
            scale: 0.82,
            y: -18,
            borderRadius: 28,
            filter: 'brightness(.58)',
            ease: 'none',
          }, 0)
          .fromTo(section, { clipPath: 'inset(100% 0 0 0)', yPercent: 8, autoAlpha: 0.2 }, {
            clipPath: 'inset(0% 0 0 0)',
            yPercent: 0,
            autoAlpha: 1,
            ease: 'none',
          }, 0)
          .fromTo(header, { y: 70, autoAlpha: 0 }, {
            y: 0,
            autoAlpha: 1,
            duration: 0.4,
            ease: 'power2.out',
          }, 0.45)
          .fromTo(cards, { y: 55, autoAlpha: 0, scale: 0.94 }, {
            y: 0,
            autoAlpha: 1,
            scale: 1,
            duration: 0.5,
            stagger: 0.08,
            ease: 'power3.out',
          }, 0.58);

        return undefined;
      },
    );

    ScrollTrigger.refresh();
    return () => media.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section value-section" id="pourquoi">
      {/* Image de fond subtile */}
      <div className="section-bg-image" aria-hidden="true">
        <img src="/images/desktop_code.jpg" alt="" loading="lazy" />
        <div className="section-bg-overlay" />
      </div>

      <div className="wrap">
        {/* Header */}
        <div className="value-header">
          <ScrollReveal>
            <p className="eyebrow">
              <span className="eyebrow-line" />
              {isEnglish ? 'Why work with me' : 'Pourquoi me faire confiance'}
            </p>
          </ScrollReveal>
          <h2>
            <TextReveal text={isEnglish ? 'What makes me' : 'Ce qui me rend'} />
            <br />
            <TextReveal text={isEnglish ? 'different' : 'différent'} delay={0.15} className="text-accent" />
          </h2>
          <ScrollReveal delay={0.3}>
            <p className="value-header-desc">
              {isEnglish
                ? 'I do more than write code. I understand your needs, turn them into practical solutions, and support you through delivery.'
                : "Je ne me contente pas de coder. Je comprends votre besoin, je le traduis en solution concrète et je vous accompagne jusqu'à la livraison."}
            </p>
          </ScrollReveal>
        </div>

        {/* Grille features avec numéros */}
        <div className="value-features-grid">
          {displayedFeatures.map((f, i) => (
            <ScrollReveal key={f.num} delay={i * 0.12}>
              <motion.div
                className="value-feature-card"
                whileHover={{ y: -6, transition: { duration: 0.3 } }}
              >
                <span className="value-feature-num">{f.num}</span>
                <div className="value-feature-icon">
                  <i className={`bi ${f.icon}`} />
                </div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
                <div className="value-feature-stat">
                  <span className="value-stat-number">{f.stat}</span>
                  <span className="value-stat-label">{f.statLabel}</span>
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>

        {/* Bandeau image + citation */}
        <ScrollReveal delay={0.5}>
          <div className="value-banner">
            <div className="value-banner-image">
              <ParallaxImage src="/images/laptop_code.jpg" alt="Développement en cours" speed={0.1} />
            </div>
            <div className="value-banner-content">
              <div className="value-banner-quote">
                <i className="bi bi-quote" />
                <p>{isEnglish ? 'Every project is a chance to create something useful, beautiful, and built to last.' : "Chaque projet est une opportunité de créer quelque chose d'utile, beau et durable."}</p>
              </div>
              <div className="value-banner-cta">
                <a className="btn btn-main" href="/contact">
                  <i className="bi bi-envelope" /> {isEnglish ? 'Let’s discuss your project' : 'Discutons de votre projet'}
                </a>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
