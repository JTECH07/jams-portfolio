import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import FactsSection from './FactsSection';
import ServicesSection from './ServicesSection';
import useLanguage from '../../useLanguage';

gsap.registerPlugin(ScrollTrigger);

function addFactsReveal(timeline, stats, offset = 0) {
  const title = stats.querySelector('.facts-title');
  const headingMeta = stats.querySelector('.facts-heading-meta');
  const divider = stats.querySelector('.facts-divider');
  const cards = gsap.utils.toArray('.fact-big', stats);
  const horizontalRules = gsap.utils.toArray('.fact-card-rule', stats);
  const verticalRules = gsap.utils.toArray('.fact-card-divider', stats);
  const counters = gsap.utils.toArray('.fact-number-value', stats);
  const suffixes = gsap.utils.toArray('.fact-number-suffix', stats);
  const orbits = gsap.utils.toArray('.facts-orbit', stats);
  const chartBars = gsap.utils.toArray('.fact-chart-bar', stats);
  const chartRings = gsap.utils.toArray('.fact-chart-ring-value', stats);
  const chartLines = gsap.utils.toArray('.fact-chart-line', stats);
  const chartDots = gsap.utils.toArray('.fact-chart-dot', stats);
  const chartYearLines = gsap.utils.toArray('.fact-chart-year-line', stats);
  const chartYearPoints = gsap.utils.toArray('.fact-chart-year-point', stats);

  timeline
    .fromTo(title, { yPercent: 118, skewY: 3, rotateX: -12 }, {
      yPercent: 0,
      skewY: 0,
      rotateX: 0,
      duration: 0.95,
      ease: 'expo.out',
    }, offset)
    .fromTo(headingMeta, { x: 34, autoAlpha: 0 }, {
      x: 0,
      autoAlpha: 1,
      duration: 0.65,
      ease: 'power3.out',
    }, offset + 0.18)
    .fromTo(divider, { scaleX: 0, transformOrigin: 'left center' }, {
      scaleX: 1,
      duration: 0.8,
      ease: 'power4.inOut',
    }, offset + 0.12)
    .fromTo(cards, { y: 48, x: 18, autoAlpha: 0, clipPath: 'inset(100% 0 0 0)' }, {
      y: 0,
      x: 0,
      autoAlpha: 1,
      clipPath: 'inset(0% 0 0 0)',
      duration: 0.85,
      stagger: 0.12,
      ease: 'expo.out',
    }, offset + 0.22)
    .fromTo(horizontalRules, { scaleX: 0 }, {
      scaleX: 1,
      duration: 0.7,
      stagger: 0.12,
      ease: 'power4.out',
    }, offset + 0.28)
    .fromTo(verticalRules, { scaleY: 0 }, {
      scaleY: 1,
      duration: 0.7,
      stagger: 0.12,
      ease: 'power4.out',
    }, offset + 0.32)
    .fromTo(suffixes, { y: 18, autoAlpha: 0, scale: 0.72 }, {
      y: 0,
      autoAlpha: 1,
      scale: 1,
      duration: 0.55,
      stagger: 0.1,
      ease: 'back.out(2)',
    }, offset + 0.48)
    .fromTo(orbits, { scale: 0.72, rotate: -12, autoAlpha: 0 }, {
      scale: 1,
      rotate: 0,
      autoAlpha: 1,
      duration: 1.15,
      stagger: 0.12,
      ease: 'expo.out',
    }, offset)
    .fromTo(chartBars, { scaleY: 0, autoAlpha: 0 }, {
      scaleY: 1,
      autoAlpha: 1,
      duration: 0.75,
      stagger: 0.07,
      ease: 'back.out(1.8)',
    }, offset + 0.42)
    .fromTo(chartLines, { strokeDasharray: 240, strokeDashoffset: 240 }, {
      strokeDashoffset: 0,
      duration: 0.9,
      ease: 'power3.out',
    }, offset + 0.48)
    .fromTo(chartDots, { scale: 0, transformOrigin: 'center' }, {
      scale: 1,
      duration: 0.45,
      stagger: 0.08,
      ease: 'back.out(2)',
    }, offset + 0.65)
    .fromTo(chartYearLines, { scaleX: 0, transformOrigin: 'left center' }, {
      scaleX: 1,
      duration: 0.75,
      ease: 'power3.out',
    }, offset + 0.42)
    .fromTo(chartYearPoints, { scale: 0, transformOrigin: 'center' }, {
      scale: 1,
      duration: 0.5,
      stagger: 0.12,
      ease: 'back.out(2.2)',
    }, offset + 0.5);

  chartRings.forEach((ring) => {
    const targetOffset = Number(ring.getAttribute('stroke-dashoffset'));
    timeline.fromTo(ring, { strokeDashoffset: ring.getAttribute('stroke-dasharray') }, {
      strokeDashoffset: targetOffset,
      duration: 1,
      ease: 'power3.out',
    }, offset + 0.38);
  });

  counters.forEach((counter, index) => {
    const value = { current: 0 };
    timeline.fromTo(counter, { y: 60, autoAlpha: 0, filter: 'blur(8px)' }, {
      y: 0,
      autoAlpha: 1,
      filter: 'blur(0px)',
      duration: 0.55,
      ease: 'power3.out',
    }, offset + 0.38 + index * 0.1);

    timeline.to(value, {
      current: Number(counter.dataset.target),
      duration: 0.85,
      ease: 'power4.out',
      onUpdate: () => {
        counter.textContent = String(Math.floor(value.current));
      },
    }, offset + 0.48 + index * 0.1);
  });
}

export default function ServicesStatsTransition() {
  const isEnglish = useLanguage() === 'en';
  const transitionRef = useRef(null);

  useEffect(() => {
    const root = transitionRef.current;
    const curtain = root?.querySelector('.services-exit-stage');
    const stats = root?.querySelector('.facts-section');
    const services = root?.querySelector('.services-section');
    if (!root || !curtain || !stats || !services) return undefined;

    const media = gsap.matchMedia();
    media.add(
      {
        desktop: '(min-width: 769px) and (prefers-reduced-motion: no-preference)',
        mobile: '(max-width: 768px) and (prefers-reduced-motion: no-preference)',
        reducedMotion: '(prefers-reduced-motion: reduce)',
      },
      ({ conditions }) => {
        if (conditions.reducedMotion) {
          gsap.set(curtain, { clearProps: 'display' });
          gsap.set([services, stats], { clearProps: 'transform,opacity,clipPath' });
          stats.querySelectorAll('.fact-number-value').forEach((counter) => {
            counter.textContent = counter.dataset.target;
          });
          gsap.set(stats.querySelector('.facts-title'), { yPercent: 0 });
          gsap.set(stats.querySelector('.facts-divider'), { scaleX: 1 });
          gsap.set(gsap.utils.toArray('.fact-big', stats), { y: 0, autoAlpha: 1 });
          gsap.set(gsap.utils.toArray('.fact-card-rule', stats), { scaleX: 1 });
          gsap.set(gsap.utils.toArray('.fact-card-divider', stats), { scaleY: 1 });
          return undefined;
        }

        gsap.set(curtain, { clearProps: 'display' });
        if (conditions.mobile) {
          gsap.set([services, stats], { clearProps: 'transform,opacity,clipPath' });
          const statsTimeline = gsap.timeline({
            scrollTrigger: {
              trigger: stats,
              start: 'top 78%',
              once: true,
            },
          });
          addFactsReveal(statsTimeline, stats);
          return undefined;
        }

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: curtain,
            start: 'top top',
            end: '+=100%',
            scrub: 1,
            pin: curtain,
            pinSpacing: false,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        timeline
          .fromTo(curtain, {
            xPercent: 0,
            scale: 1,
            autoAlpha: 1,
          }, {
            xPercent: -32,
            scale: 0.96,
            autoAlpha: 0.42,
            ease: 'none',
          }, 0)
          .fromTo(stats, {
            xPercent: 100,
            scale: 0.96,
          }, {
            xPercent: 0,
            scale: 1,
            ease: 'none',
          }, 0);

        const statsTimeline = gsap.timeline({
          scrollTrigger: {
            trigger: stats,
            start: 'top 82%',
            once: true,
          },
        });
        statsTimeline.call(() => {
          gsap.to(stats, {
            xPercent: 0,
            scale: 1,
            duration: 0.01,
            overwrite: true,
          });
          addFactsReveal(statsTimeline, stats, 0.12);
        });
        return undefined;
      },
      root,
    );

    ScrollTrigger.refresh();
    return () => media.revert();
  }, []);

  return (
    <div className="services-stats-transition" ref={transitionRef}>
      <ServicesSection />
      <div className="services-exit-stage" aria-hidden="true">
        <div className="services-exit-grid" />
        <p className="services-exit-kicker">{isEnglish ? 'Services / 01—04' : 'Services / 01—04'}</p>
        <h2>
          {isEnglish ? <>Built to make<br /><span>an impact.</span></> : <>Pensé pour créer<br /><span>de l’impact.</span></>}
        </h2>
        <p className="services-exit-next">
          {isEnglish ? 'A closer look at the numbers' : 'Un regard sur les chiffres'}
          <i className="bi bi-arrow-right" />
        </p>
        <span className="services-exit-edge" />
      </div>
      <FactsSection />
    </div>
  );
}
