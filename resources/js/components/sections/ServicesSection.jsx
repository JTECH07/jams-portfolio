import React from 'react';
import { motion } from 'motion/react';
import ScrollReveal from '../ui/ScrollReveal';
import TextReveal from '../ui/TextReveal';
import MagneticButton from '../ui/MagneticButton';
import ParallaxImage from '../ui/ParallaxImage';
import useLanguage from '../../useLanguage';

const services = [
  {
    icon: 'bi-globe2',
    title: 'Sites Web',
    desc: 'Sites vitrines, e-commerce, plateformes — de la maquette au déploiement.',
    href: '/services',
    img: '/images/Site Stats-cuate.svg',
  },
  {
    icon: 'bi-phone-fill',
    title: 'Applications Mobile',
    desc: 'Apps natives et cross-platform avec Flutter pour iOS et Android.',
    href: '/services',
    img: '/images/Course app.gif',
  },
  {
    icon: 'bi-palette-fill',
    title: 'UI/UX Design',
    desc: "Interfaces intuitives et esthétiques centrées sur l'expérience utilisateur.",
    href: '/services',
    img: '/images/Website Creator.gif',
  },
  {
    icon: 'bi-robot',
    title: 'IA & Automatisation',
    desc: "Intégration d'IA et automatisation de workflows.",
    href: '/services',
    img: '/images/artificial-intelligence-animate.svg',
  },
];

const container = { hidden: {}, visible: { transition: { staggerChildren: 0.12 } } };
const item = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] } },
};

export default function ServicesSection() {
  const isEnglish = useLanguage() === 'en';
  const displayedServices = isEnglish
    ? [
      { ...services[0], title: 'Websites', desc: 'Showcase sites, e-commerce, and platforms — from design to deployment.' },
      { ...services[1], title: 'Mobile apps', desc: 'Native and cross-platform apps with Flutter for iOS and Android.' },
      { ...services[2], title: 'UI/UX Design', desc: 'Intuitive, polished interfaces focused on real user needs.' },
      { ...services[3], title: 'AI & Automation', desc: 'AI integrations and workflow automation.' },
    ]
    : services;

  return (
    <section className="section services-section" style={{ background: 'var(--bg)', borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)' }}>
      <div className="section-bg-image" aria-hidden="true">
        <img src="/images/code.jpg" alt="" loading="lazy" />
        <div className="section-bg-overlay" />
      </div>

      <div className="wrap" style={{ position: 'relative', zIndex: 1 }}>
        <div className="section-head" style={{ textAlign: 'center', marginBottom: 48 }}>
          <ScrollReveal>
            <p className="eyebrow" style={{ justifyContent: 'center' }}>
              <span className="eyebrow-line" /> {isEnglish ? 'Services' : 'Services'}
            </p>
          </ScrollReveal>
          <h2 style={{ textAlign: 'center' }}><TextReveal text={isEnglish ? 'How I can help' : 'Ce que je peux faire pour vous'} /></h2>
        </div>

        <motion.div
          className="services-grid"
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {displayedServices.map((s) => (
            <motion.a
              key={s.title}
              href={s.href}
              className="service-card-link"
              variants={item}
              whileHover={{ y: -8 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            >
              <div className="service-card glass">
                <div className="service-card-img">
                  <img src={s.img} alt={s.title} loading="lazy" />
                  <div className="service-card-img-overlay" />
                </div>
                <div className="service-icon">
                  <i className={`bi ${s.icon}`} />
                </div>
                <h4>{s.title}</h4>
                <p>{s.desc}</p>
                <span className="service-arrow"><i className="bi bi-arrow-right" /></span>
              </div>
            </motion.a>
          ))}
        </motion.div>

        <ScrollReveal delay={0.4} style={{ marginTop: 48 }}>
          <div className="btn-row services-cta-row">
            <MagneticButton strength={0.2}>
              <a className="btn btn-main btn-lg" href="/contact">
                <i className="bi bi-rocket-takeoff" /> {isEnglish ? 'Start a project' : 'Démarrer un projet'}
              </a>
            </MagneticButton>
            <MagneticButton strength={0.2}>
              <a className="btn btn-ghost btn-lg" href="/contact">
                <i className="bi bi-envelope-fill" /> {isEnglish ? 'Get in touch' : 'Me contacter'}
              </a>
            </MagneticButton>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
