import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import Experience from "@/components/sections/Experience";
import Certifications from "@/components/sections/Certifications";
import Achievements from "@/components/sections/Achievements";
import FreelanceServices from "@/components/sections/FreelanceServices";
import Contact from "@/components/sections/Contact";
import CustomCursor from "@/components/ui/CustomCursor";

export default function Home() {
  return (
    <>
      <CustomCursor />
      <main className="min-h-screen bg-white dark:bg-[#0f0f0f]">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Achievements />
        <Experience />
        <Certifications />
        <Contact />
        
        {/* Footer */}
        <footer className="py-12 border-t border-slate-100 dark:border-white/5 text-center">
          <p className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400">
            © 2026 Ishwari Lamkhade • Clean Code & Creativity
          </p>
        </footer>
      </main>
    </>
  );
}
