import { Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout";
import { Cv } from "./pages/Cv";
import { NotFound } from "./pages/NotFound";
import { Project } from "./pages/Project";
import { Projects } from "./pages/Projects";
import { TextPage } from "./pages/TextPage";

export function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<TextPage name="home" />} />
        <Route path="overview" element={<TextPage name="overview" />} />
        <Route path="portfolio" element={<Projects />} />
        <Route path="portfolio/:slug" element={<Project />} />
        <Route path="cv" element={<Cv />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
