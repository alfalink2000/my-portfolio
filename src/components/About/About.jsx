import React from "react";
import { motion } from "framer-motion";
import img from "../../assets/images/8.1.webp";
import img3 from "../../assets/images/10.webp";
import img2 from "../../assets/images/etecsa.webp";
import img1 from "../../assets/images/upr.webp";
import img4 from "../../assets/images/title1.webp";
import img5 from "../../assets/images/43c8e9fa01044176a7f885359f0f8275.webp";
import pdf from "../../assets/documents/Currículum.pdf";
import "../../styles/About/About.css";

// Textos constantes fuera del componente
const ES_TEXTS = [
  "💻 Creo soluciones digitales robustas y escalables que combinan funcionalidad impecable con diseño atractivo.",
  "🚀 Especialista en React.js y arquitecturas modernas, me apasiona escribir código limpio y bien estructurado.",
  "🎯 En mis proyectos priorizo la experiencia de usuario y el alto rendimiento, superando expectativas técnicas y de negocio.",
  "🌱 Cuando no estoy programando, me encuentras aprendiendo sobre diseño UX/UI o explorando nuevas tecnologías.",
];

const EN_TEXTS = [
  "💻 I create robust and scalable digital solutions combining flawless functionality with attractive design.",
  "🚀 React.js specialist and modern architectures expert, passionate about writing clean and well-structured code.",
  "🎯 In my projects I prioritize user experience and high performance, exceeding technical and business expectations.",
  "🌱 When I'm not coding, you'll find me learning about UX/UI design or exploring new technologies.",
];

const ES_TIMELINE = [
  {
    title: "Título de Ingeniero Informático",
    institution: "Universidad Hermanos Saíz Montes de Oca",
    period: "2019-2023",
    achievements: [],
  },
  {
    title: "Ponente Nacional",
    project: "Sistema de Informatización para la Salud",
    period: "2023-2024",
    achievements: [
      "Desarrollo de solución integral para informatización hospitalaria",
    ],
  },
  {
    title: "Especialista en Informática de Empresa de Telecomunicaciones",
    project: "ETECSA",
    period: "2024-2025",
    achievements: [
      "Desarrollo y mantenimiento de sistemas internos",
      "Optimización de procesos de telecomunicaciones",
      "Soporte técnico especializado",
    ],
  },
  {
    title: "Desarrollador de Software Freelance",
    service: "Soluciones personalizadas desde mi estudio",
    period: "2023-Actualidad",
    achievements: ["Desarrollo de aplicaciones web y móviles"],
  },
];

const EN_TIMELINE = [
  {
    title: "Computer Engineering Degree",
    institution: "Hermanos Saíz Montes de Oca University",
    period: "2019-2023",
    achievements: [],
  },
  {
    title: "National Speaker",
    project: "Health Informatization System",
    period: "2023-2024",
    achievements: [
      "Development of comprehensive hospital informatization solution",
    ],
  },
  {
    title: "IT Specialist",
    project: "ETECSA",
    period: "2024-2025",
    achievements: [
      "Development and maintenance of internal systems",
      "Telecommunications processes optimization",
      "Specialized technical support",
    ],
  },
  {
    title: "Freelance Software Developer",
    service: "Custom solutions from my studio",
    period: "2023-Present",
    achievements: ["Web and mobile applications development"],
  },
];

// Configuración común de animaciones
const animationConfig = {
  once: true,
  margin: "-100px",
};

const animationConfigButton = {
  once: true,
  margin: "20px",
};

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: animationConfig,
};

const fadeIn = {
  initial: { opacity: 0 },
  whileInView: { opacity: 1 },
  viewport: animationConfig,
};

const fadeInButton = {
  initial: { opacity: 0 },
  whileInView: { opacity: 1 },
  viewport: animationConfigButton,
};

// Componente memoizado para items del timeline
const TimelineItem = React.memo(({ item, index }) => (
  <motion.div
    className="timeline-item"
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay: 0.1 * index }}
  >
    <div className="timeline-marker">
      <div className="marker-dot"></div>
      {index < 3 && <div className="marker-line"></div>}
    </div>
    <div className="timeline-content">
      <h4>{item.title}</h4>
      <p className="timeline-description">
        {item.institution && (
          <span className="institution">{item.institution}</span>
        )}
        {item.project && <span className="project">{item.project}</span>}
        {item.service && <span className="service">{item.service}</span>}
        <span className="timeline-period">{item.period}</span>
      </p>
      {item.achievements.length > 0 && (
        <ul className="timeline-achievements">
          {item.achievements.map((achievement, i) => (
            <li key={i}>{achievement}</li>
          ))}
        </ul>
      )}
    </div>
  </motion.div>
));

// Componente principal memoizado
export const About = React.memo(({ language }) => {
  // Pre-carga de imágenes
  React.useEffect(() => {
    const preloadImages = [img, img1, img2, img3, img4, img5];
    preloadImages.forEach((imageSrc) => {
      const img = new Image();
      img.src = imageSrc;
    });
  }, []);

  // Handler memoizado para descarga
  const handleDownloadCV = React.useCallback(() => {
    const link = document.createElement("a");
    link.href = pdf;
    link.download =
      language === "es" ? "CV_Leonel_Machin.pdf" : "Leonel_Machin_Resume.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }, [language]);

  return (
    <section
      id="conoceme"
      className="about-section"
      style={{ paddingBottom: "150px" }}
    >
      {/* Reducido a una sola esfera para mejor rendimiento */}
      <div className="moving-sphere"></div>
      <div className="moving-sphere"></div>

      <div id="aboutme" className="scrolled-1" />

      <div className="about-container">
        <motion.h2
          className="about-title"
          {...fadeInUp}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {language === "es" ? "Sobre Mí" : "About Me"}
        </motion.h2>

        <div className="styled-hr"></div>

        <div className="about-grid">
          <motion.div
            className="about-image-container"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={animationConfig}
            transition={{ duration: 0.8 }}
          >
            <div className="image-wrapper">
              <motion.img
                src={img}
                alt="Leonel Machin"
                className="profile-image"
                loading="lazy"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              />
            </div>
          </motion.div>

          <motion.div
            className="about-content"
            {...fadeIn}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <motion.p
              className="about-intro"
              {...fadeInUp}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              {language === "es" ? (
                <>
                  ¡Hola! Soy <span className="highlight">Leonel Machin</span>,
                  Ingeniero Informático y Desarrollador Full Stack con
                  especialización en React.
                </>
              ) : (
                <>
                  Hi! I'm <span className="highlight">Leonel Machin</span>,
                  Computer Engineer and Full Stack Developer specialized in
                  React.
                </>
              )}
            </motion.p>

            <motion.div className="about-details">
              {(language === "es" ? ES_TEXTS : EN_TEXTS).map((text, index) => (
                <motion.p
                  key={index}
                  className="about-detail-item"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.1 * index }}
                >
                  {text}
                </motion.p>
              ))}

              <motion.div
                className="cv-download-container"
                {...fadeInButton}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                <motion.button
                  className="cv-download-btn"
                  onClick={handleDownloadCV}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {language === "es" ? "Descargar CV" : "Download CV"}
                  <span className="pulse-effect"></span>
                </motion.button>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>

        {/* Sección de trayectoria */}
        <div className="about-timeline-section">
          <div className="about-grid-two">
            <motion.div
              className="about-content-second"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={animationConfig}
              transition={{ duration: 0.8 }}
            >
              <motion.h3
                className="section-subtitle-one"
                {...fadeInUp}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                {language === "es" ? "Mi Trayectoria" : "My Career Path"}
                <span className="title-decoration"></span>
              </motion.h3>

              <div className="timeline">
                {(language === "es" ? ES_TIMELINE : EN_TIMELINE).map(
                  (item, index) => (
                    <TimelineItem
                      key={`${language}-${index}`}
                      item={item}
                      index={index}
                    />
                  )
                )}
              </div>
            </motion.div>

            <motion.div
              className="stacked-images-container"
              {...fadeIn}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <div className="image-stack">
                {[img1, img2, img3, img4, img5].map((imageSrc, i) => (
                  <motion.img
                    key={i}
                    src={imageSrc}
                    alt={`Proyecto ${i + 1}`}
                    className={`stacked-image image-${i + 1}`}
                    loading="lazy"
                    whileHover={{ zIndex: 4, scale: 1.05, rotate: 0 }}
                  />
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
});
