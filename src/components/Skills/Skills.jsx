import React from "react";
import { motion } from "framer-motion";
import "../../styles/Skills/Skills.css";

import reacticon from "../../assets/icons/react.png";
import api from "../../assets/icons/API.png";
import css from "../../assets/icons/css.png";
import express from "../../assets/icons/express.png";
import graph from "../../assets/icons/graph.png";
import html from "../../assets/icons/html.png";
import javascript from "../../assets/icons/javascript4.png";
import mysql from "../../assets/icons/MySQL.png";
import node from "../../assets/icons/node.png";
import redux from "../../assets/icons/redux.png";
import vite from "../../assets/icons/vite.png";

export const Skills = ({ language }) => {
  const texts = {
    title: language === "es" ? "Habilidades Técnicas" : "Technical Skills",
    subtitle:
      language === "es"
        ? "Tecnologías que domino y uso regularmente"
        : "Technologies I master and regularly use",
    categories: {
      frontend: language === "es" ? "Frontend" : "Frontend",
      backend: language === "es" ? "Backend" : "Backend",
      other: language === "es" ? "Otras Tecnologías" : "Other Technologies",
    },
  };

  const getSkillDescription = (skillName, lang) => {
    const descriptions = {
      es: {
        HTML: "Maquetación semántica y accesible",
        "CSS/Sass": "Estilos modernos con animaciones y responsive design",
        JavaScript: "ES6+, Node.js, programación funcional y asíncrona",
        "React.js": "Componentes, hooks, context API y optimización",
        Redux: "Gestión de estado global y middlewares",
        "Vite.js": "Bundling moderno y desarrollo rápido",
        "Node.js": "Backend con Express y APIs REST/GraphQL",
        Express: "Creación de APIs y servidores web",
        "REST APIs": "Diseño e implementación de endpoints",
        MySQL: "Diseño de bases de datos relacionales",
        GraphQL: "Consultas, mutaciones y suscripciones",
        Git: "Control de versiones y flujos de trabajo",
        Docker: "Contenedores y entornos aislados",
        Canva: "Diseño gráfico básico y prototipado",
        Scrum: "Metodologías ágiles y gestión de proyectos",
        Webpack: "Configuración y optimización de builds",
        Postman: "Testing y documentación de APIs",
      },
      en: {
        HTML: "Semantic and accessible markup",
        "CSS/Sass": "Modern styles with animations and responsive design",
        JavaScript: "ES6+, Node.js, functional and async programming",
        "React.js": "Components, hooks, context API and optimization",
        Redux: "Global state management and middlewares",
        "Vite.js": "Modern bundling and fast development",
        "Node.js": "Backend with Express and REST/GraphQL APIs",
        Express: "API and web server creation",
        "REST APIs": "Endpoint design and implementation",
        MySQL: "Relational database design",
        GraphQL: "Queries, mutations and subscriptions",
        Git: "Version control and workflows",
        Docker: "Containers and isolated environments",
        Canva: "Basic graphic design and prototyping",
        Scrum: "Agile methodologies and project management",
        Webpack: "Build configuration and optimization",
        Postman: "API testing and documentation",
      },
    };
    return descriptions[lang][skillName] || "";
  };

  const frontendSkills = [
    { name: "HTML", icon: html },
    { name: "CSS/Sass", icon: css },
    { name: "JavaScript", icon: javascript },
    { name: "React.js", icon: reacticon },
    { name: "Redux", icon: redux },
    { name: "Vite.js", icon: vite },
  ];

  const backendSkills = [
    { name: "Node.js", icon: node },
    { name: "Express", icon: express },
    { name: "JavaScript", icon: javascript },
    { name: "REST APIs", icon: api },
    { name: "MySQL", icon: mysql },
    { name: "GraphQL", icon: graph },
  ];

  const otherSkills = [
    { name: "Git", icon: "🌿" },
    { name: "Docker", icon: "🐳" },
    { name: "Canva", icon: "🎨" },
    { name: "Scrum", icon: "🔄" },
    { name: "Webpack", icon: "📦" },
    { name: "Postman", icon: "🔗" },
  ];

  const getSkillHoverColor = (skillName) => {
    const hoverColors = {
      // Frontend skills
      HTML: "#e34f26",
      "CSS/Sass": "#1572b6",
      JavaScript: "#f7df1e",
      "React.js": "#61dafb",
      Redux: "#764abc",
      "Vite.js": "#646cff",

      // Backend skills
      "Node.js": "#339933",
      Express: "#000000",
      "REST APIs": "#ff6b6b",
      MySQL: "#4479a1",
      GraphQL: "#e10098",

      // Other skills
      Git: "#f05032",
      Docker: "#2496ed",
      Canva: "#00c4cc",
      Scrum: "#009688",
      Webpack: "#8dd6f9",
      Postman: "#ff6c37",
    };

    return hoverColors[skillName] || "#6e8efb";
  };

  const SkillCard = ({ skill }) => {
    const hoverColor = getSkillHoverColor(skill.name);
    return (
      <motion.div
        className="skill-card"
        style={{ "--hover-color": hoverColor }}
        whileHover={{ y: -5 }}
        transition={{ duration: 0.2 }}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <div className="skill-card-header">
          {typeof skill.icon === "string" &&
          skill.icon.match(/\.(png|jpg|jpeg|webp)$/) ? (
            <img
              src={skill.icon}
              alt={skill.name}
              className="skill-card-icon"
            />
          ) : (
            <span className="skill-card-emoji">{skill.icon}</span>
          )}
          <h4>{skill.name}</h4>
        </div>

        <div className="skill-card-body">
          <p>{getSkillDescription(skill.name, language)}</p>
        </div>

        <div className="skill-card-divider">
          <hr className="divider-line" />
          <div className="divider-ornament">◆</div>
        </div>
      </motion.div>
    );
  };

  return (
    <section id="habilidades" className="skills-section">
      <div className="moving-sphere"></div>
      <div className="moving-sphere"></div>
      <div className="moving-sphere"></div>

      <div className="skills-container">
        <motion.div
          className="subtitles"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <div className="titleCenter">
            <motion.h2
              className="section-title"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <motion.span
                className="title-decorator"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
              >
                //
              </motion.span>{" "}
              {texts.title}
            </motion.h2>
          </div>

          <motion.p
            className="section-subtitle"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            {texts.subtitle}
          </motion.p>
        </motion.div>

        <div className="skills-grid-cards">
          {/* Sección Frontend */}
          <motion.div
            className="frontend-section"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="category-title-card frontend-title">
              <span className="title-icon-card">💻</span>{" "}
              {texts.categories.frontend}
            </h3>
            <div className="skills-card-container">
              {frontendSkills.map((skill, index) => (
                <SkillCard key={`front-${index}`} skill={skill} />
              ))}
            </div>
          </motion.div>

          {/* Separador Visual */}
          <div className="section-divider">
            <div className="divider-line"></div>
            <div className="divider-ornament">
              <div className="ornament-circle"></div>
              <div className="ornament-dots">
                <div className="dot"></div>
                <div className="dot"></div>
                <div className="dot"></div>
              </div>
            </div>
          </div>

          {/* Sección Backend */}
          <motion.div
            className="backend-section"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div className="backend-title-container">
              <h3 className="category-title-card backend-title">
                {texts.categories.backend}{" "}
                <span className="title-icon-card">🖥️</span>
              </h3>
            </div>
            <div className="skills-card-container">
              {backendSkills.map((skill, index) => (
                <SkillCard key={`back-${index}`} skill={skill} />
              ))}
            </div>
          </motion.div>

          {/* Sección Otras Tecnologías (full width) */}
          <motion.div
            className="other-section full-width"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h3 className="category-title-card">
              <span className="title-icon-card">🛠️</span>{" "}
              {texts.categories.other}
            </h3>
            <div className="skills-card-container">
              {otherSkills.map((skill, index) => (
                <SkillCard key={`other-${index}`} skill={skill} />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
