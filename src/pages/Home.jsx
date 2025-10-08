import { IconsManifest } from "react-icons";
import Hero from "../components/Hero";
import Introduction from "../components/Introduction";
import Skills from "../components/Skills";
import WorkExperience from "../components/WorkExperience";
import ProjectsSection from "../components/ProjectsSection";
import Testimonials from "../components/Testimonials";
import Contact from "../components/Contact";
function Home() {
  return (
    <>
      <Hero />
      <Introduction />
      <Skills /> 
      <WorkExperience />
      <ProjectsSection />
       <Testimonials />
         <Contact />;
    </>
  );
}

export default Home;
