import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Présentation from "../Components/HomeComponents/Présentation";
import TechSkills from "../Components/HomeComponents/TechSkills";
import Projects from "../Components/HomeComponents/Projects";
import Timeline from "../Components/HomeComponents/Timeline";
import Contact from "../Components/HomeComponents/Contact";
import AnimatedBackground from "../Components/AnimatedBackground";
import { useScrollToSection } from "../hooks/useScrollToSection";

const Home = () => {
  const location = useLocation();
  const { scrollToSection } = useScrollToSection();

  useEffect(() => {
    if (location.state?.targetId) {
      // Laisse le layout se stabiliser avant de scroller
      requestAnimationFrame(() => {
        scrollToSection(location.state.targetId);
      });

      // Nettoyage de l'état pour éviter de rescroller au refresh
      window.history.replaceState({}, document.title);
    }
  }, [location.state, scrollToSection]);

  return (
    <div className="min-h-screen w-full overflow-x-hidden relative">
      <AnimatedBackground />
      <div className="relative z-10">
        <section id="présentation" className="pt-20 md:pt-32 lg:pt-36">
          <Présentation />
        </section>
        <section id="techskills" className="py-16 lg:py-24">
          <TechSkills />
        </section>
        <section id="projects" className="py-16 lg:py-24">
          <Projects />
        </section>
        <section id="timeline" className="py-16 lg:py-24">
          <Timeline />
        </section>
        <section id="contact" className="py-16 lg:py-24">
          <Contact />
        </section>
      </div>
    </div>
  );
};

export default Home;
