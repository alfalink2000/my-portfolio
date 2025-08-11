import { React, useEffect, useState } from "react";
import { Header } from "./components/Header/Header";
import { About } from "./components/About/About";
import { Skills } from "./components/Skills/Skills";
import { ReactAdvantages } from "./components/ventajas/ReactAdvantages";
import { Projects } from "./components/Projects/Projects";
import { Contact } from "./components/Contact/Contact";
import { Footer } from "./components/Footer/Footer";
import "./styles/app/App.css";

import AOS from "aos";
import "aos/dist/aos.css";

import { ImagePreloader } from "./components/ImagePreloader/ImagePreloader";

// Lista todas las imágenes críticas de tu aplicación
const CRITICAL_IMAGES = [
  "/assets/images/fondo1.webp",
  "/assets/images/imgperfil1.webp",
  "/assets/images/8.1.webp",
  "/assets/images/upr.webp",
  "/assets/images/title.webp",
  "/assets/images/10.webp",
  "/assets/images/p1.webp",
  "/assets/images/p2.webp",
  "/assets/images/p3.webp",
  "/assets/images/p1-1.webp",
  "/assets/images/p2-2.webp",
  "/assets/images/p3-1.webp",
  "/assets/images/carr1.webp",
  "/assets/images/carr2.webp",
  "/assets/images/carr3.webp",
  "/assets/images/carr4.webp",
  "/assets/images/carr13.webp",
  "/assets/images/carr5.webp",
  "/assets/images/carr6.webp",
  "/assets/images/carr7.webp",
  "/assets/images/carr8.webp",
  "/assets/images/carr9.webp",
  "/assets/images/carr10.webp",
  "/assets/images/carr11.webp",
  "/assets/images/carr12.webp",
];

export function App() {
  const [language, setLanguage] = useState("es"); // Estado del idioma

  useEffect(() => {
    AOS.init({ duration: 800 });
  }, []);

  return (
    <ImagePreloader
      imageUrls={CRITICAL_IMAGES}
      fallback={
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: "100vh",
            backgroundColor: "#ffffff",
          }}
        >
          <div className="spinner"></div>
          <style>{`
            .spinner {
              width: 50px;
              height: 50px;
              border: 5px solid rgba(0, 0, 0, 0.1);
              border-radius: 50%;
              border-top-color: #3498db;
              animation: spin 1s ease-in-out infinite;
            }
            @keyframes spin {
              to { transform: rotate(360deg); }
            }
          `}</style>
        </div>
      }
    >
      <div className="app">
        <Header language={language} setLanguage={setLanguage} />
        <About language={language} />
        <Skills language={language} />
        <ReactAdvantages language={language} />
        <Projects language={language} />
        <Contact language={language} />
        <Footer language={language} />
      </div>
    </ImagePreloader>
  );
}
