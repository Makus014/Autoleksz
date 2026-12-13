import type { Metadata } from 'next';
import { ProjectGrid, ProjectList } from '@/components/ProjectList';
import Window from '@/components/Window';
import { getProjects } from '@/lib/projects';
import styles from './page.module.css';

export const metadata: Metadata = { title: 'Side projects' };

export default async function SideProjectsPage() {
  const [side, archive] = await Promise.all([getProjects('side'), getProjects('archive')]);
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
