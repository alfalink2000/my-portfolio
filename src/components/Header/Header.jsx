import { useState, useEffect, useRef, useMemo, useCallback, memo } from "react";
import {
  motion,
  useScroll,
  useTransform,
  AnimatePresence,
} from "framer-motion";
import {
  RiFacebookFill,
  RiWhatsappFill,
  RiTelegramFill,
  RiGithubFill,
  RiCodeSSlashLine,
  RiMenuLine,
  RiCloseLine,
  RiArrowDownLine,
} from "react-icons/ri";
import reacticon from "../../assets/icons/react.png";
import javascript from "../../assets/icons/js.png";
import node from "../../assets/icons/node.png";
import img from "../../assets/images/fondo1.webp";
import imgperfil from "../../assets/images/imgperfil1.webp";
import pdf from "../../assets/documents/Currículum.pdf";

import { LanguageSwitcher } from "../LanguageSwitcher/LanguageSwitcher";

import "../../styles/Header/HeaderDos.css";

const SocialIcon = memo(({ icon, url }) => (
  <motion.a
    href={url}
    target="_blank"
    rel="noopener noreferrer"
    className="hero-social-icon backdrop-blur-sm"
    whileHover={{
      y: -3,
      scale: 1.1,
      transition: { duration: 0.2 },
    }}
    whileTap={{ scale: 0.9 }}
  >
    {icon}
  </motion.a>
));

export const Header = ({ language, setLanguage }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("inicio");
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef(null);
  const [isBorderActive, setIsBorderActive] = useState(false);
  const [randomMessage, setRandomMessage] = useState("");
  const [imageLoaded, setImageLoaded] = useState(false);

  // Memoized data
  const memoizedSkills = useMemo(
    () => [
      { name: "React.js", icon: reacticon },
      { name: "Node.js", icon: node },
      { name: "JavasCript", icon: javascript },
    ],
    []
  );

  const memoizedSections = useMemo(
    () => [
      { id: "inicio", name: language === "es" ? "Inicio" : "Home" },
      { id: "conoceme", name: language === "es" ? "Sobre mí" : "About me" },
      { id: "habilidades", name: language === "es" ? "Habilidades" : "Skills" },
      { id: "proyectos", name: language === "es" ? "Proyectos" : "Projects" },
      { id: "servicios", name: language === "es" ? "Servicios" : "Services" },
      { id: "contacto", name: language === "es" ? "Contacto" : "Contact" },
    ],
    [language]
  );

  const messages = useMemo(
    () =>
      language === "es"
        ? [
            "¡Encantado de comenzar!",
            "¡Manos a la obra!",
            "¡Construyamos algo increíble!",
            "¡Listo para colaborar!",
            "¡Empecemos esta aventura digital!",
            "¡Código listo para despegar! 🚀",
            "¡Transformemos tu visión en código!",
            "¡Desarrollo en marcha! 💻",
            "¡Innovación en proceso!",
            "¡Solución técnica activada!",
            "¡Preparado para crear magia digital!",
            "¡Tu proyecto está en buenas manos!",
          ]
        : [
            "Delighted to start!",
            "Let's get to work!",
            "Let's build something amazing!",
            "Ready to collaborate!",
            "Let's start this digital adventure!",
            "Code ready for takeoff! 🚀",
            "Let's turn your vision into code!",
            "Development underway! 💻",
            "Innovation in progress!",
            "Technical solution activated!",
            "Ready to create digital magic!",
            "Your project is in good hands!",
          ],
    [language]
  );

  // Animation configs
  const bounceAnimation = {
    y: [0, -10, 0],
    transition: {
      duration: 1.5,
      repeat: Infinity,
      repeatDelay: memoizedSkills.length * 0.3,
      ease: "easeInOut",
    },
  };

  const headerButtonStyle = {
    whileHover: { scale: 1.05 },
    whileTap: { scale: 0.95 },
  };

  // Handlers
  const toggleLanguage = useCallback(() => {
    setLanguage((prev) => (prev === "es" ? "en" : "es"));
  }, [setLanguage]);

  const handleLinkClick = useCallback((e, sectionId) => {
    e.preventDefault();
    setIsMenuOpen(false);

    setTimeout(() => {
      const element = document.getElementById(sectionId);
      if (element) {
        const windowWidth = window.innerWidth;
        let baseOffset = windowWidth <= 768 ? -20 : -80;

        // Mantener los offsets originales para desktop
        const additionalOffset = sectionId === "conoceme" ? 80 : 0;
        const additionalOffset1 = sectionId === "proyectos" ? 90 : 0;
        const additionalOffset2 = sectionId === "servicios" ? 60 : 0;
        const additionalOffset3 = sectionId === "contacto" ? 100 : 0;

        // Agregar ajustes específicos solo para móvil (<= 768px)
        let mobileAdjustment = 0;
        if (windowWidth <= 768) {
          switch (sectionId) {
            case "conoceme":
              mobileAdjustment = 20; // ajuste adicional para móvil
              break;
            case "proyectos":
              mobileAdjustment = 25; // ajuste adicional para móvil
              break;
            case "servicios":
              mobileAdjustment = 15; // ajuste adicional para móvil
              break;
            case "contacto":
              mobileAdjustment = 30; // ajuste adicional para móvil
              break;
            default:
              mobileAdjustment = 0;
          }
        }

        // Agregar ajustes específicos para móviles pequeños (<= 400px)
        let smallMobileAdjustment = 0;
        if (windowWidth <= 400) {
          switch (sectionId) {
            case "conoceme":
              smallMobileAdjustment = -90; // ajuste extra para móviles pequeños
              break;
            case "proyectos":
              smallMobileAdjustment = -100; // ajuste extra para móviles pequeños
              break;
            case "servicios":
              smallMobileAdjustment = -100; // ajuste extra para móviles pequeños
              break;
            case "contacto":
              smallMobileAdjustment = -120; // ajuste extra para móviles pequeños
              break;
            default:
              smallMobileAdjustment = 0;
          }
        }

        window.scrollTo({
          top:
            element.offsetTop +
            baseOffset +
            additionalOffset +
            additionalOffset1 +
            additionalOffset2 +
            additionalOffset3 +
            mobileAdjustment +
            smallMobileAdjustment,
          behavior: "smooth",
        });
      }
    }, 100);
  }, []);

  const downloadCV = useCallback(() => {
    const link = document.createElement("a");
    link.href = pdf;
    link.download =
      language === "es" ? "CV_Leonel_Machin.pdf" : "Leonel_Machin_Resume.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }, [language]);

  const handleWorkTogether = useCallback(() => {
    setIsBorderActive(true);
    let newMessage;
    do {
      newMessage = messages[Math.floor(Math.random() * messages.length)];
    } while (newMessage === randomMessage && messages.length > 1);

    setRandomMessage(newMessage);
    setTimeout(() => setIsBorderActive(false), 3000);
  }, [messages, randomMessage]);

  // Effects
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      setScrolled(scrollPosition > 50);

      memoizedSections.forEach((section) => {
        const element = document.getElementById(section.id);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (
            scrollPosition + 100 >= offsetTop &&
            scrollPosition < offsetTop + offsetHeight
          ) {
            setActiveSection(section.id);
          }
        }
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [memoizedSections]);

  useEffect(() => {
    const preloadImages = async () => {
      const images = [
        img,
        imgperfil,
        ...memoizedSkills.map((skill) => skill.icon),
      ];
      await Promise.all(
        images.map((src) => {
          return new Promise((resolve) => {
            const img = new Image();
            img.src = src;
            img.onload = resolve;
          });
        })
      );
      setImageLoaded(true);
      document.querySelector(".hero-section")?.classList.add("loaded");
    };

    preloadImages();
  }, [memoizedSkills]);

  const navBackground = useTransform(
    useScroll().scrollY,
    [0, 100],
    ["rgba(255, 255, 255, 0)", "rgba(255, 255, 255, 0.98)"]
  );

  return (
    <motion.header
      className="header-fullscreen"
      ref={headerRef}
      style={{ background: navBackground }}
    >
      <nav className="header-nav">
        <div className="header-nav-content">
          <div className="header-logo">
            <motion.div
              className="header-logo-icon"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <span className="header-logo-initial" translate="no">
                P
              </span>
            </motion.div>
            <span className="header-logo-text" translate="no">
              {language === "es" ? "Portafolio" : "Portfolio"}
            </span>
          </div>

          <div className="header-desktop-nav">
            {memoizedSections.map((section) => (
              <motion.div
                key={section.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <a
                  href={`#${section.id}`}
                  onClick={(e) => handleLinkClick(e, section.id)}
                  className={`header-nav-link ${
                    activeSection === section.id ? "header-nav-link-active" : ""
                  }`}
                >
                  {section.name}
                </a>
              </motion.div>
            ))}
          </div>

          <div className="header-desktop-nav">
            <LanguageSwitcher
              language={language}
              setLanguage={toggleLanguage}
            />
            <motion.button
              className="header-btn-outline"
              onClick={downloadCV}
              {...headerButtonStyle}
            >
              {language === "es" ? "Descargar CV" : "Download CV"}
            </motion.button>
            <motion.button
              onClick={(e) => handleLinkClick(e, "contacto")}
              className="header-btn-primary"
              {...headerButtonStyle}
            >
              {language === "es" ? "Contáctame" : "Contact Me"}
            </motion.button>
          </div>

          <motion.button
            className="header-mobile-menu-btn"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <div className="header-mobile-menu-icon">
              {isMenuOpen ? (
                <RiCloseLine size={24} />
              ) : (
                <RiMenuLine size={24} />
              )}
            </div>
          </motion.button>
        </div>

        <AnimatePresence>
          {isMenuOpen && (
            <>
              <motion.div
                className="header-mobile-menu-overlay"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsMenuOpen(false)}
              />

              <motion.div
                className="header-mobile-menu"
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              >
                <div className="header-mobile-menu-content">
                  <div className="header-mobile-language-switcher">
                    <LanguageSwitcher
                      language={language}
                      setLanguage={toggleLanguage}
                      mobile
                    />
                    <hr />
                  </div>

                  {memoizedSections.map((section) => (
                    <motion.div
                      key={section.id}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <a
                        href={`#${section.id}`}
                        onClick={(e) => handleLinkClick(e, section.id)}
                        className={`header-mobile-nav-link ${
                          activeSection === section.id
                            ? "header-mobile-nav-link-active"
                            : ""
                        }`}
                      >
                        {section.name}
                      </a>
                    </motion.div>
                  ))}

                  <div className="header-mobile-menu-buttons">
                    <motion.button
                      className="header-btn-outline"
                      onClick={downloadCV}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {language === "es" ? "Descargar CV" : "Download CV"}
                    </motion.button>
                    <motion.button
                      onClick={(e) => handleLinkClick(e, "contacto")}
                      className="header-btn-primary"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {language === "es" ? "Contáctame" : "Contact Me"}
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </nav>

      <section
        id="inicio"
        className="hero-section"
        style={{
          background: `linear-gradient(to bottom, #f0f4ff, #e6f7ff), url(${img})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundBlendMode: "overlay",
          transition: "background 0.5s ease",
        }}
      >
        <div className="hero-overlay"></div>
        <div className="hero-gradient-circle-1"></div>
        <div className="hero-gradient-circle-2"></div>
        <div className="hero-gradient-circle-3"></div>

        <div className="hero-content">
          <div className="hero-grid">
            <div className="hero-text-content">
              <div className="hero-text-group">
                <p className="hero-greeting">
                  {language === "es" ? "¡Hola! Soy" : "Hi! I'm"}
                </p>
                <h1 className="hero-title">
                  {language === "es" ? "Desarrollador" : "Developer"}
                  <span className="hero-title-gradient">
                    {" "}
                    {language === "es" ? "Web FullStack" : "FullStack Web"}
                  </span>
                </h1>
                <p className="hero-subtitle">
                  {language === "es"
                    ? "Creo experiencias digitales increíbles combinando diseño atractivo con código limpio y funcional."
                    : "I create amazing digital experiences combining attractive design with clean and functional code."}
                </p>
              </div>
              <div className="hero-actions">
                <motion.button
                  onClick={handleWorkTogether}
                  className="hero-btn-primary"
                  {...headerButtonStyle}
                  disabled={isBorderActive}
                >
                  {language === "es"
                    ? "Trabajemos Juntos"
                    : "Let's Work Together"}
                </motion.button>
                <motion.button
                  onClick={(e) => handleLinkClick(e, "proyectos")}
                  className="hero-btn-secondary"
                  {...headerButtonStyle}
                >
                  {language === "es" ? "Ver Proyectos" : "View Projects"}
                </motion.button>
              </div>

              <div className="hero-social-container">
                {
                  <div className="hero-social-icons">
                    {[
                      {
                        icon: (
                          <RiGithubFill
                            className="social-icon-github"
                            size={24}
                          />
                        ),
                        url: "https://github.com/alfalink2000",
                      },
                      {
                        icon: (
                          <RiFacebookFill
                            className="social-icon-facebook"
                            size={24}
                            style={{ color: "#1877f2" }} // Azul Facebook como fallback
                          />
                        ),
                        url: "https://www.facebook.com/share/16AEYuDD6n/",
                      },
                      {
                        icon: (
                          <RiWhatsappFill
                            className="social-icon-watsapp"
                            size={24}
                            style={{ color: "#0faa48ff" }} // Verde WhatsApp
                          />
                        ),
                        url: "https://wa.me/5352880034",
                      },
                      {
                        icon: (
                          <RiTelegramFill
                            className="social-icon-Telegram"
                            size={24}
                            style={{ color: "#cc0033c5" }} // Azul Telegram
                          />
                        ),
                        url: "https://t.me/alfalink2000",
                      },
                    ].map((social, index) => (
                      <motion.a
                        key={index}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hero-social-icon backdrop-blur-sm"
                        whileHover={{
                          y: -3,
                          scale: 1.1,
                          transition: { duration: 0.2 },
                        }}
                        whileTap={{ scale: 0.9 }}
                      >
                        {social.icon}
                      </motion.a>
                    ))}
                  </div>
                }
              </div>
              <div className="hero-stats">
                {memoizedSkills.map((skill, index) => (
                  <motion.div
                    key={index}
                    className="hero-skill-item"
                    initial={{ opacity: 20, y: 20 }}
                    animate={{
                      opacity: 1,
                      y: 0,
                      y: [0, -10, 0],
                    }}
                    transition={{
                      delay: 0.5 + index * 0.2,
                      duration: 1.5,
                      repeat: Infinity,
                      repeatDelay: memoizedSkills.length * 0.3,
                      ease: "easeInOut",
                    }}
                  >
                    <div className="hero-skill-icon">
                      <img
                        src={skill.icon}
                        alt={skill.name}
                        style={{ width: "45px", height: "45px" }}
                      />
                    </div>
                    <div className="hero-skill-label">{skill.name}</div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="hero-image-container">
              <div className={`weld-message ${isBorderActive ? "active" : ""}`}>
                {randomMessage}
              </div>
              <div className="hero-image-bg"></div>

              <motion.div
                className={`hero-profile-image ${
                  isBorderActive ? "weld-effect" : ""
                }`}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
              >
                <img
                  src={imgperfil}
                  alt="Perfil profesional"
                  className="hero-profile-img"
                />
              </motion.div>
              <motion.div
                className="hero-status-badge"
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                <div className="hero-status-content">
                  <div className="hero-status-indicator"></div>
                  <span className="hero-status-text">
                    {language === "es"
                      ? "Disponible para proyectos"
                      : "Available for projects"}
                  </span>
                </div>
              </motion.div>

              <motion.div
                className="hero-code-badge"
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.7 }}
              >
                <div className="hero-code-content">
                  <div className="hero-code-icon">
                    <RiCodeSSlashLine className="text-white text-xl" />
                  </div>
                  <div>
                    <div className="hero-code-title">
                      {language === "es" ? "Código Limpio" : "Clean Code"}
                    </div>
                    <div className="hero-code-subtitle">
                      {language === "es"
                        ? "Mejores Prácticas"
                        : "Best Practices"}
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        <motion.div
          className="hero-scroll-indicator"
          initial={{ x: -20 }}
          animate={{ x: 0 }}
          transition={{
            repeat: Infinity,
            repeatType: "reverse",
            duration: 3.5,
            ease: "easeInOut",
            repeatDelay: 3,
          }}
          onClick={(e) => handleLinkClick(e, "conoceme")}
          style={{ cursor: "pointer" }}
        >
          <div className="hero-scroll-icon">
            <RiArrowDownLine color="white" size={19} />
          </div>
        </motion.div>
      </section>
    </motion.header>
  );
};
