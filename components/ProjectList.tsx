import { Fragment } from 'react';
import type { Project } from '@/lib/projects';
import Panel from './Panel';
import ProjectSection from './ProjectSection';
import styles from './ProjectList.module.css';

/** White panel with one full project after another, separated by rules. */
export function ProjectList({ projects, headingLevel }: { projects: Project[]; headingLevel: 2 | 3 }) {
  return (
    <Panel>
      {projects.map((project, i) => (
        <Fragment key={project.slug}>
          {i > 0 && <hr className={styles.rule} />}
          <ProjectSection
            title={project.title}
            headingLevel={headingLevel}
            meta={project.meta}
            stack={project.stack}
            link={project.link}
            url={project.url}
            urlLabel={project.urlLabel}
            adTagline={project.adTagline}
            adColor={project.adColor}
            adColorDark={project.adColorDark}
            image={
              project.image && project.imageAlt && project.imageWidth && project.imageHeight
                ? {
                    src: project.image,
                    alt: project.imageAlt,
                    width: project.imageWidth,
                    height: project.imageHeight,
                  }
                : undefined
            }
          >
            {project.content}
          </ProjectSection>
        </Fragment>
      ))}
    </Panel>
  );
}

/** Three-column grid of compact project cards (one column on narrow screens). */
export function ProjectGrid({ projects, headingLevel }: { projects: Project[]; headingLevel: 2 | 3 }) {
  return (
    <div className={styles.grid}>
      {projects.map((project) => (
        <ProjectSection
          key={project.slug}
          variant="card"
          title={project.title}
          headingLevel={headingLevel}
          meta={project.meta}
          stack={project.stack}
          link={project.link}
        >
          {project.content}
        </ProjectSection>
      ))}
    </div>
  );
}
