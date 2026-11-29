import { useCallback, useEffect, useRef, useState } from 'react';
import { siteContent } from '../data/siteContent';
import { ArrowAction } from './ArrowAction';
import { MediaImage } from './MediaImage';
import { SectionHeading } from './SectionHeading';
import styles from './Projects.module.css';

type Project = (typeof siteContent.projects.items)[number];

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className={styles.card} data-card>
      <header className={styles.cardHead}>
        <div className={styles.cardText}>
          <h3 className={styles.cardTitle} title={project.title}>
            {project.title}
          </h3>
          <p className={styles.cardDescription}>{project.description}</p>
        </div>
        <ArrowAction
          href={project.href}
          ariaLabel={project.actionLabel}
          size="small"
          className={styles.projectAction}
        />
      </header>
      <div className={styles.media}>
        {project.imageUrl ? (
          <MediaImage
            src={project.imageUrl}
            alt={project.title}
            fallback={siteContent.projects.imagePlaceholder}
            className={styles.projectImage}
          />
        ) : (
          <span className={styles.placeholder}>
            {siteContent.projects.imagePlaceholder}
          </span>
        )}
      </div>
      <ul className={styles.meta}>
        {project.tags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>
    </article>
  );
}

const ArrowLeftIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <polyline points="15 18 9 12 15 6" />
  </svg>
);

const ArrowRightIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <polyline points="9 18 15 12 9 6" />
  </svg>
);

export function Projects() {
  const items = siteContent.projects.items;
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  const updateArrows = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    setCanPrev(el.scrollLeft > 1);
    setCanNext(el.scrollLeft < maxScroll - 1);
  }, []);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    updateArrows();
    el.addEventListener('scroll', updateArrows, { passive: true });
    const ro = new ResizeObserver(updateArrows);
    ro.observe(el);
    window.addEventListener('resize', updateArrows);
    return () => {
      el.removeEventListener('scroll', updateArrows);
      ro.disconnect();
      window.removeEventListener('resize', updateArrows);
    };
  }, [updateArrows]);

  const scrollByCard = (direction: 1 | -1) => {
    const el = scrollerRef.current;
    if (!el) return;
    const cards = el.querySelectorAll<HTMLElement>('[data-card]');
    if (cards.length === 0) return;
    // Distanza esatta tra una card e la successiva (include il gap).
    const step =
      cards.length > 1
        ? cards[1].offsetLeft - cards[0].offsetLeft
        : cards[0].offsetWidth;
    el.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  return (
    <section id={siteContent.sectionIds.projects} className={styles.section}>
      <div className="container">
        <div className={styles.headingRow}>
          <SectionHeading className={styles.sectionHeading}>
            {siteContent.projects.title}
          </SectionHeading>
          <div
            className={styles.controls}
            role="group"
            aria-label={siteContent.projects.ui.controlsAriaLabel}
          >
            <button
              type="button"
              className={styles.arrow}
              onClick={() => scrollByCard(-1)}
              disabled={!canPrev}
              aria-label={siteContent.projects.ui.previousLabel}
            >
              <ArrowLeftIcon />
            </button>
            <button
              type="button"
              className={styles.arrow}
              onClick={() => scrollByCard(1)}
              disabled={!canNext}
              aria-label={siteContent.projects.ui.nextLabel}
            >
              <ArrowRightIcon />
            </button>
          </div>
        </div>

        <div
          ref={scrollerRef}
          className={styles.scroller}
          role="region"
          aria-label={siteContent.projects.ui.carouselAriaLabel}
          tabIndex={0}
        >
          {items.map((project) => (
            <div className={styles.slot} key={project.id}>
              <ProjectCard project={project} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}