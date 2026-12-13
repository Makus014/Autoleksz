import type { Metadata } from 'next';
import { ProjectList } from '@/components/ProjectList';
import Window from '@/components/Window';
import { getProjects } from '@/lib/projects';

export const metadata: Metadata = { title: 'Work' };

export default async function WorkPage() {
  const projects = await getProjects('work');
  return (
    <Window id="work" title="Work" titleAs="h1">
      <ProjectList projects={projects} headingLevel={2} />
    </Window>
  );
}
