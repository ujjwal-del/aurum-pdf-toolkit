import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import "./index.css";
import "./App.css";
import "virtual:uno.css";

import App from "./App.jsx";

import About from "./pages/About.jsx";
import Contact from "./pages/Contact.jsx";
import PrivacyPolicy from "./pages/PrivacyPolicy.jsx";
import TermsOfService from "./pages/TermsOfService.jsx";

const toolRoutes = [
  ["merge", "merge"],
  ["split", "split"],
  ["compress", "compress"],
  ["pdf-to-word", "pdf-to-word"],
  ["pdf-to-jpg", "pdf-to-jpg"],
  ["jpg-to-pdf", "jpg-to-pdf"],
  ["edit", "edit"],
  ["ocr", "ocr"],
  ["sign", "sign"],
  ["watermark", "watermark"],
  ["rotate", "rotate"],
  ["organize", "organize"],
  ["protect", "protect"],
  ["unlock", "unlock"],
  ["html-to-pdf", "html-to-pdf"],
  ["compare", "compare"],
  ["crop", "crop"],
  ["page-numbers", "page-numbers"],
];

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />

        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms" element={<TermsOfService />} />

        {toolRoutes.map(([path, slug]) => (
          <Route
            key={path}
            path={`/${path}`}
            element={<App initialToolSlug={slug} />}
          />
        ))}

        <Route path="*" element={<App />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>
);
