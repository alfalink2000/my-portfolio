import { React, useCallback } from "react";
import {
  FaGithub,
  FaLinkedin,
  FaFacebook,
  FaWhatsapp,
  FaTelegram,
} from "react-icons/fa";
import { FiMail } from "react-icons/fi";
import { motion } from "framer-motion";
import "../../styles/Footer/Footer.css";

export const Footer = ({ language }) => {
  const texts = {
    contact: language === "es" ? "Contacto" : "Contact",
    social: language === "es" ? "Redes Sociales" : "Social Media",
    connect: language === "es" ? "Conectemos" : "Let's Connect",
    rights:
      language === "es"
        ? "Todos los derechos reservados"
        : "All rights reserved",
    description:
      language === "es"
        ? "Desarrollador apasionado creando experiencias digitales excepcionales"
        : "Passionate developer crafting exceptional digital experiences",
    links: {
      whatsapp: language === "es" ? "WhatsApp" : "WhatsApp",
      email: language === "es" ? "Correo" : "Email",
      telegram: language === "es" ? "Telegram" : "Telegram",
      facebook: language === "es" ? "Facebook" : "Facebook",
      github: language === "es" ? "GitHub" : "GitHub",
      linkedin: language === "es" ? "LinkedIn" : "LinkedIn",
    },
  };

  const handleLinkClick = useCallback((e, sectionId) => {
    e.preventDefault();

    setTimeout(() => {
      const element = document.getElementById(sectionId);
      if (element) {
        const baseOffset = window.innerWidth <= 768 ? -20 : -70;
        const additionalOffset3 = sectionId === "contacto" ? 20 : 0;
        window.scrollTo({
          top: element.offsetTop + baseOffset + additionalOffset3,
          behavior: "smooth",
        });
      }
    }, 100);
  }, []);

  const socialLinks = [
    {
      icon: <FaWhatsapp />,
      text: texts.links.whatsapp,
      url: "https://wa.me/52880034",
      color: "#25D366",
    },
    {
      icon: <FiMail />,
      text: texts.links.email,
      url: "mailto:alfalink2000@gmail.com",
      color: "#D44638",
    },
    {
      icon: <FaTelegram />,
      text: texts.links.telegram,
      url: "https://t.me/alfalink2000",
      color: "#0088CC",
    },
    {
      icon: <FaFacebook />,
      text: texts.links.facebook,
      url: "https://www.facebook.com/share/16AEYuDD6n/",
      color: "#1877F2",
    },
    {
      icon: <FaGithub />,
      text: texts.links.github,
      url: "https://github.com/alfalink2000",
      color: "#181717",
    },
    {
      icon: <FaLinkedin />,
      text: texts.links.linkedin,
      url: "https://www.linkedin.com/in/leonel-machin-remis-7104b3286/",
      color: "#0A66C2",
    },
  ];

  return (
    <footer className="footer">
      {/* Elementos decorativos de bordes */}
      <div className="footer-border-top"></div>
      <div className="footer-border-bottom"></div>

      {/* Patrón de conexión decorativo */}
      <div className="connection-pattern"></div>

      <div className="footer-container">
        {/* Sección de descripción/branding */}
        <motion.div
          className="footer-section footer-brand"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <motion.h3
            className="footer-name"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.2 }}
          >
            Leonel Machin Remis
          </motion.h3>
          <p className="footer-description">{texts.description}</p>
        </motion.div>

        {/* Sección de Contacto */}
        <motion.div
          className="footer-section"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
        >
          <h3 className="footer-title">{texts.contact}</h3>
          <div className="footer-links">
            {socialLinks.slice(0, 3).map((link, index) => (
              <motion.a
                key={index}
                href={link.url}
                className="footer-link"
                whileHover={{ x: 5, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.2 }}
                style={{ "--hover-color": link.color }}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="link-icon" style={{ color: link.color }}>
                  {link.icon}
                </span>
                <span className="link-text">{link.text}</span>
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Sección de Redes Sociales */}
        <motion.div
          className="footer-section"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <h3 className="footer-title">{texts.social}</h3>
          <div className="footer-links">
            {socialLinks.slice(3).map((link, index) => (
              <motion.a
                key={index}
                href={link.url}
                className="footer-link"
                whileHover={{ x: 5, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.2 }}
                style={{ "--hover-color": link.color }}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="link-icon" style={{ color: link.color }}>
                  {link.icon}
                </span>
                <span className="link-text">{link.text}</span>
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Sección de llamada a la acción */}
        <motion.div
          className="footer-section footer-cta"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <h3 className="footer-title">{texts.connect}</h3>
          <p className="footer-cta-text">
            {language === "es"
              ? "¿Tienes un proyecto en mente? ¡Hablemos!"
              : "Have a project in mind? Let's talk!"}
          </p>
          <motion.button
            className="footer-button"
            whileHover={{
              scale: 1.05,
              boxShadow: "0 5px 15px rgba(76, 201, 240, 0.3)",
            }}
            whileTap={{ scale: 0.95 }}
            onClick={(e) => handleLinkClick(e, "contacto")}
          >
            {language === "es" ? "Enviar mensaje" : "Send message"}
          </motion.button>
        </motion.div>
      </div>

      {/* Copyright */}
      <motion.div
        className="footer-bottom"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        viewport={{ once: true }}
      >
        <div className="footer-bottom-content">
          <p>© {new Date().getFullYear()} Leonel Machin Remis</p>
          <div className="footer-divider"></div>
          <p>{texts.rights}</p>
        </div>
      </motion.div>
    </footer>
  );
};
