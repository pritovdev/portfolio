import { useEffect, lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import { useLanguage, useText } from "./locales/useText";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Education from "./pages/Education";
import Experience from "./pages/Experience";
import Home from "./pages/Home";
import Projects from "./pages/Projects";
import Skills from "./pages/Skills";
import NotFound from "./pages/NotFound";
import Nav from "./components/Nav";
import Footer from "./components/Footer";

const Earthquakes = lazy(() => import("./pages/Earthquakes"));

function App() {
  const prefixes = ["/", "/es", "/fr"];
  const language = useLanguage();
  const { title, description } = useText().site;

  // Updates the parts of index.html that React doesn't draw
  useEffect(() => {
    document.documentElement.lang = language;
    document.title = title;
    document.querySelector('meta[name="description"]').content = description;
  }, [language, title, description]);

  return (
    <>
      <Nav />

      <main>
        <Routes>
          {prefixes.map((prefix) => (
            <Route key={prefix} path={prefix}>
              <Route index element={<Home />} />
              <Route path="about" element={<About />} />
              <Route path="contact" element={<Contact />} />
              <Route path="education" element={<Education />} />
              <Route path="experience" element={<Experience />} />
              <Route path="projects" element={<Projects />} />
              <Route path="projects/earthquakes" element={
                <Suspense fallback={null}>
                  <Earthquakes />
                </Suspense>
              } />
              <Route path="skills" element={<Skills />} />
            </Route>
          ))}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Footer />
    </>
  )
}

export default App
