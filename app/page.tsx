import dynamic from 'next/dynamic';
import { Navbar } from '@/components/Navbar';
import { ScrollProgress } from '@/components/ScrollProgress';
import { Hero } from '@/components/Hero';
import { TechMarquee } from '@/components/TechMarquee';
import { About } from '@/components/About';
import { Skills } from '@/components/Skills';
import { PageFadeIn } from "@/components/PageFadeIn";

const ParticleNetwork = dynamic(
  () => import('@/components/ParticleNetwork').then((m) => ({ default: m.ParticleNetwork })),
  { ssr: false }
);

const Projects = dynamic(() =>
  import("@/components/Projects").then((mod) => ({ default: mod.Projects })),
);

const Achievements = dynamic(() =>
  import("@/components/Achievements").then((mod) => ({
    default: mod.Achievements,
  })),
);

const Leadership = dynamic(() =>
  import("@/components/Leadership").then((mod) => ({
    default: mod.Leadership,
  })),
);

const Contact = dynamic(() =>
  import("@/components/Contact").then((mod) => ({ default: mod.Contact })),
);

export default function HomePage() {
  return (
    <PageFadeIn>
      {/* 3-D rotating particle mesh — fixed behind all content */}
      <ParticleNetwork />

      <main className="relative z-10 flex min-h-screen flex-col">
        <ScrollProgress />
        <Navbar />
        <Hero />
        <TechMarquee />
        <About />
        <Skills />
        <Projects />
        <Achievements />
        <Leadership />
        <Contact />
        <footer className="border-t border-white/10 py-6 text-center text-[11px] text-slate-500">
          Designed and built as a learning-focused, production-style portfolio.
          © {new Date().getFullYear()} Samiksha.
        </footer>
      </main>
    </PageFadeIn>
  );
}
