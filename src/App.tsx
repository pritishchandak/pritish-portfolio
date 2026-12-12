import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Layout } from "./components/layout/Layout";
import { PersonaProvider } from "./hooks/usePersona";
import { PrintProvider } from "./hooks/usePrint";
import { ThemeProvider } from "./hooks/useTheme";
import About from "./pages/About";
import Career from "./pages/Career";
import CareerPerspectives from "./pages/CareerPerspectives";
import Contact from "./pages/Contact";
import Expertise from "./pages/Expertise";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import Projects from "./pages/Projects";
import ResumeCenter from "./pages/ResumeCenter";
import { personas } from "./utils/data";

const basename = import.meta.env.BASE_URL.replace(/\/+$/, "") || undefined;

export default function App() {
  return (
    <ThemeProvider>
      <PersonaProvider>
        <PrintProvider>
          <BrowserRouter basename={basename} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
            <Routes>
              <Route element={<Layout />}>
                <Route index element={<Home />} />
                <Route path="about" element={<About />} />
                <Route path="career" element={<Career />} />
                <Route path="expertise" element={<Expertise />} />
                <Route path="projects" element={<Projects />} />
                <Route path="perspectives" element={<CareerPerspectives />} />
                {personas.map((persona) => (
                  <Route key={persona.id} path={persona.slug} element={<CareerPerspectives personaSlug={persona.slug} />} />
                ))}
                <Route path="ai-leadership" element={<Navigate to="/product-leadership" replace />} />
                <Route path="resumes" element={<ResumeCenter />} />
                <Route path="contact" element={<Contact />} />
                <Route path="*" element={<NotFound />} />
              </Route>
            </Routes>
          </BrowserRouter>
        </PrintProvider>
      </PersonaProvider>
    </ThemeProvider>
  );
}
