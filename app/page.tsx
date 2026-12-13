import HomeDesktop from '@/components/HomeDesktop';
import HomePhone from '@/components/HomePhone';

/** Home / About. Both layouts are in the static HTML; CSS media queries show one (600px breakpoint). */
export default function Home() {
  return (
    <>
      <HomeDesktop />
      <HomePhone />
    </>
  );
}
