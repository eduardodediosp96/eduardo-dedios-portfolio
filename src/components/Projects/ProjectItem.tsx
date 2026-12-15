import { Fragment } from 'react';
import type { MouseEvent } from 'react';
import { useNavigate } from 'react-router-dom';
// @Styles
import {
  Row,
  RowArrow,
  RowKind,
  RowMeta,
  RowName,
  RowNumber,
  RowShot,
  RowText,
} from './Projects.styles';

export type ProjectView = {
  key: string;
  number: string;
  title: string;
  subtitle?: string;
  kind: string;
  href: string;
  // In-app route of a guided tour (#/tour/<id>), opened through the router.
  tour?: string;
  host?: string;
  cta?: string;
  image: string;
  position: string;
  technologies: readonly string[];
};

type ProjectItemProps = {
  view: ProjectView;
  active: boolean;
  onActivate: () => void;
};

// One line of the index. On desktop hovering or focusing it drives the shared
// preview stage; below that the row carries its own screenshot.
const ProjectItem = ({ view, active, onActivate }: ProjectItemProps) => {
  const navigate = useNavigate();
  const { tour } = view;

  // Through the router, so closing the tour comes back here.
  const openTour = (event: MouseEvent) => {
    if (!tour) return;
    event.preventDefault();
    // Slide the sidebar out, then swap to the tour — unless the visitor
    // prefers reduced motion, in which case go at once.
    const shell = document.querySelector<HTMLElement>('[data-appshell]');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (shell && !reduce) {
      shell.setAttribute('data-leaving', 'true');
      window.setTimeout(() => navigate(tour), 720);
    } else {
      navigate(tour);
    }
  };

  return (
    <Row
      href={view.href}
      onClick={tour ? openTour : undefined}
      target={tour ? undefined : '_blank'}
      rel={tour ? undefined : 'noopener noreferrer'}
      data-active={active}
      onMouseEnter={onActivate}
      onFocus={onActivate}
    >
      <RowNumber className="row-number">{view.number}</RowNumber>
      <RowText>
        <RowName className="row-name">
          {view.title}
          {view.subtitle && <small>{view.subtitle}</small>}
        </RowName>
        <RowMeta className="row-meta">
          <RowKind>{view.kind}</RowKind>
          {view.technologies.map((technology, index) => (
            // Each name and its trailing dot stay together, so a wrap never
            // starts a line with a separator; the space between them may break.
            <Fragment key={technology}>
              {index > 0 && ' '}
              <span className="tech">
                {technology}
                {index < view.technologies.length - 1 && ' ·'}
              </span>
            </Fragment>
          ))}
        </RowMeta>
      </RowText>
      <RowArrow className="row-arrow" aria-hidden>↗</RowArrow>
      <RowShot src={view.image} position={view.position} alt="" loading="lazy" />
    </Row>
  );
};

export default ProjectItem;
