import { ProjectList } from './ProjectList';
import Window from './Window';
import { getProjects } from '@/lib/projects';

/**
 * The Work projects. The /work/ route wraps them in a Window (h1 title); `embedded` renders just the
 * list, for the Explorer tab on the home desktop (the tab's window title is the heading above it).
 */
export default async function WorkContent({ embedded = false }: { embedded?: boolean }) {
  const projects = await getProjects('work');
  if (embedded) return <ProjectList projects={projects} headingLevel={3} />;
  return (
    <Window id="work" title="Work" titleAs="h1">
      <ProjectList projects={projects} headingLevel={2} />
    </Window>
  );
}
