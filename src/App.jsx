import NavBar from "./components/NavBar";
import Banner from "./components/Banner";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { useReveal } from "./hooks/useReveal";
import { usePointerFx } from "./hooks/usePointerFx";

function App() {
  useReveal();
  usePointerFx();

  return (
    <>
      <NavBar />
      <main id="main-content">
        <Banner />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
