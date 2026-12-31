import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Layout } from "./components/Layout";
import { Home } from "./pages/Home";
import { Treatments } from "./pages/Treatments";
import { About } from "./pages/About";
import { Contact } from "./pages/Contact";
import { Legal } from "./pages/Legal";

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="treatments" element={<Treatments />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="privacy-policy" element={<Legal kind="privacy" />} />
        <Route path="terms" element={<Legal kind="terms" />} />
        <Route path="accessibility" element={<Legal kind="accessibility" />} />
        <Route path="cookies" element={<Legal kind="cookies" />} />
        <Route path="*" element={<div className="container page-shell"><h1>העמוד לא נמצא</h1><a href="/">חזרה לדף הבית</a></div>} />
      </Route>
    </Routes>
  );
}

export default function App() {
  return <BrowserRouter><AppRoutes /></BrowserRouter>;
}
