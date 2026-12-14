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
            slug={project.slug}
            headingLevel={headingLevel}
            meta={project.meta}
            stack={project.stack}
            link={project.link}
            images={project.images}
            logo={project.logo}
            video={project.video}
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
