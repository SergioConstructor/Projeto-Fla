import { business } from '@/config/business';
import { sections } from '@/components/sections/registry';
import { Preloader } from '@/components/effects/Preloader';
import { CustomCursor } from '@/components/effects/CustomCursor';
import { ScrollProgress } from '@/components/effects/ScrollProgress';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { FloatingWhatsApp } from '@/components/layout/FloatingWhatsApp';

/** Server Component: composes the page from the section registry. */
export default function HomePage() {
  return (
    <>
      <Preloader brand={business.name} />
      <ScrollProgress />
      <CustomCursor />
      <Header />
      <main>
        {sections.map(({ key, Component }) => (
          <Component key={key} />
        ))}
      </main>
      <Footer />
      <FloatingWhatsApp />
      <div className="grain" aria-hidden />
    </>
  );
}
