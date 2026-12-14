import BeforeThatContent from '@/components/BeforeThatContent';
import ContactContent from '@/components/ContactContent';
import HomeDesktop from '@/components/HomeDesktop';
import HomePhone from '@/components/HomePhone';
import SideProjectsContent from '@/components/SideProjectsContent';
import ToolsContent from '@/components/ToolsContent';
import WorkContent from '@/components/WorkContent';

/**
 * Home / About. Both layouts are in the static HTML; CSS media queries show one (600px breakpoint).
 * The desktop gets the real page content for its Explorer tabs, rendered here on the server.
 */
export default function Home() {
  return (
    <>
      <HomeDesktop
        pages={{
          work: <WorkContent embedded />,
          side: <SideProjectsContent embedded />,
          before: <BeforeThatContent embedded />,
          tools: <ToolsContent embedded />,
          contact: <ContactContent embedded />,
        }}
      />
      <HomePhone />
    </>
  );
}
