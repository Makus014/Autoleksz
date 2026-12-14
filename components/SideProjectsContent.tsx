import { ProjectGrid, ProjectList } from './ProjectList';
import Window from './Window';
import { getProjects } from '@/lib/projects';
import styles from './SideProjectsContent.module.css';

/**
 * Side projects plus the archive. The route shows two Windows; `embedded` (Explorer tab on the home
 * desktop) shows the same lists under plain labels, with project titles one heading level lower.
 */
export default async function SideProjectsContent({ embedded = false }: { embedded?: boolean }) {
  const [side, archive] = await Promise.all([getProjects('side'), getProjects('archive')]);
  if (embedded) {
    return (
      <>
        <p className={styles.label}>Things I&apos;m building on the side</p>
        <ProjectList projects={side} headingLevel={3} />
        <p className={styles.label}>Archive – older projects</p>
        <p className={styles.intro}>From university, internships and my own weekends.</p>
        <ProjectGrid projects={archive} headingLevel={3} />
      </>
    );
  }
  return (
    <>
      <Window id="side" title="Things I'm building on the side" titleAs="h1">
        <ProjectList projects={side} headingLevel={2} />
      </Window>

      <Window id="archive" title="Archive – older projects">
        <p className={styles.intro}>From university, internships and my own weekends.</p>
        <ProjectGrid projects={archive} headingLevel={3} />
      </Window>
    </>
  );
}
