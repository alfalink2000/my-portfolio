import React from "react";
import { motion } from "framer-motion";
import tienda from "../../assets/images/tienda.png";
import eladeria from "../../assets/images/eladeria.png";
import hotel from "../../assets/images/hotel.png";
import pasteleria from "../../assets/images/pasteleria.png";
import restaurant from "../../assets/images/restaurant.png";
import barbery from "../../assets/images/barbery.png";
import "../../styles/Projects/ReactProjects.css";

export const Projects = ({ language, setLanguage }) => {
  // Textos traducidos
  const translations = {
    es: {
      title: "Mis Proyectos",
      subtitle: "Sitios web elegantes, funcionales y adaptados a cada negocio",
      viewProject: "Ver Proyecto",
      visitSite: "Visitar Sitio",
      projects: [
        {
          id: 1,
          title: "Gourmet Bistro",
          category: "Restaurante",
          description:
            "🍷 Vintage & Sabores | Cocina de Autor Un viaje gastronómico donde lo clásico se encuentra con lo innovador. Reservas, menú degustación y experiencias privadas.",
          tags: ["React", "Responsive", "UI/UX"],
        },
        {
          id: 2,
          title: "Horizon",
          category: "Hotel",
          description:
            "🏨 Horizonte Hotel & Spa | Landing Page Elegante Sitio web minimalista y sofisticado para el Hotel Horizonte & Spa. Destaca servicios, habitaciones y experiencias de bienestar.",
          tags: ["JavaScript", "CSS3", "Mobile-first"],
        },
        {
          id: 3,
          title: "Tienda online",
          category: "Tienda en Línea",
          description:
            "⚡Tienda online de tecnología. Componentes PC y smart devices. Demo funcional con carrito de compras.",
          tags: ["E-commerce", "React", "Redux"],
        },
        {
          id: 4,
          title: "Frost & Joy",
          category: "Heladería",
          description:
            "🍦 Frost & Joy | Heladería Artesanal Moderna Sitio web elegante para heladería premium.",
          tags: ["Landing Page", "Animation", "CSS3"],
        },
        {
          id: 5,
          title: "barber-studio-x",
          category: "Barberia",
          description:
            "Landing page profesional para barbería, desarrollada con React y Vite. Diseño moderno, responsive y con efectos interactivos para mostrar servicios, galería de trabajos y reserva de citas.",
          tags: ["Bootstrap", "JavaScript", "Responsive"],
        },
        {
          id: 6,
          title: "Dulce Tentacion",
          category: "Pastelería",
          description:
            "🍰 Landing page promocional para Dulce Tentación. Diseño responsive con catálogo de productos, galería y formulario de contacto.",
          tags: ["Bootstrap", "JavaScript", "Responsive"],
        },
      ],
    },
    en: {
      title: "My Projects",
      subtitle: "Elegant, functional websites tailored to each business",
      viewProject: "View Project",
      visitSite: "Visit Site",
      projects: [
        {
          id: 1,
          title: "Gourmet Bistro",
          category: "Restaurant",
          description:
            "🍷 Vintage & Flavors | Author's Cuisine A gastronomic journey where classic meets innovation. Reservations, tasting menus and private experiences.",
          tags: ["React", "Responsive", "UI/UX"],
        },
        {
          id: 2,
          title: "Horizon",
          category: "Hotel",
          description:
            "🏨 Horizon Hotel & Spa | Elegant Landing Page Minimalist and sophisticated website for Horizon Hotel & Spa. Highlights services, rooms and wellness experiences.",
          tags: ["JavaScript", "CSS3", "Mobile-first"],
        },
        {
          id: 3,
          title: "Online Store",
          category: "Online Store",
          description:
            "⚡Technology online store. PC components and smart devices. Functional demo with shopping cart.",
          tags: ["E-commerce", "React", "Redux"],
        },
        {
          id: 4,
          title: "Frost & Joy",
          category: "Ice Cream Shop",
          description:
            "🍦 Frost & Joy | Modern Artisanal Ice Cream Shop Elegant website for premium ice cream shop.",
          tags: ["Landing Page", "Animation", "CSS3"],
        },
        {
          id: 5,
          title: "barber-studio-x",
          category: "Barbershop",
          description:
            "Professional landing page for barbershop, developed with React and Vite. Modern design, responsive and with interactive effects to showcase services, work gallery and appointment booking.",
          tags: ["Bootstrap", "JavaScript", "Responsive"],
        },
        {
          id: 6,
          title: "Sweet Temptation",
          category: "Pastry Shop",
          description:
            "🍰 Promotional landing page for Sweet Temptation. Responsive design with product catalog, gallery and contact form.",
          tags: ["Bootstrap", "JavaScript", "Responsive"],
        },
      ],
    },
  };

  // Obtener las traducciones según el idioma actual
  const t = translations[language] || translations.es;

  // Datos de proyectos con imágenes y enlaces (estos no cambian con el idioma)
  const projectsData = [
    {
      id: 1,
      image: restaurant,
      link: "https://alfalink2000.github.io/restaurante-app/",
    },
    {
      id: 2,
      image: hotel,
      link: "https://alfalink2000.github.io/hotel-horizonte-spa/",
    },
    {
      id: 3,
      image: tienda,
      link: "https://alfalink2000.github.io/chipstore-landing-page/",
    },
    {
      id: 4,
      image: eladeria,
      link: "https://alfalink2000.github.io/frost-joy-icecream/",
    },
    {
      id: 5,
      image: barbery,
      link: "https://alfalink2000.github.io/barber-studio-x/",
    },
    {
      id: 6,
      image: pasteleria,
      link: "https://alfalink2000.github.io/dulce-tentacion-web/",
    },
  ];

  // Combinar datos estáticos con traducciones
  const projects = t.projects.map((project, index) => ({
    ...project,
    image: projectsData[index].image,
    link: projectsData[index].link,
  }));

  return (
    <section className="projects-section" id="proyectos">
      <div className="decorative-element"></div>
      <div className="projects-container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <motion.h2
            className="section-title"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {t.title}
          </motion.h2>
          <motion.p
            className="section-subtitle"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            {t.subtitle}
          </motion.p>
        </motion.div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <motion.div
              className="project-card"
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="project-image-container">
                <img
                  src={project.image}
                  alt={project.title}
                  className="project-image"
                  loading="lazy"
                />
                <div className="project-overlay">
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="view-button"
                  >
                    {t.viewProject}
                  </a>
                </div>
              </div>

              <div className="project-content">
                <span className="project-category">{project.category}</span>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>

                <div className="project-tags">
                  {project.tags.map((tag, i) => (
                    <span key={i} className="tag">
                      {tag}
                    </span>
                  ))}
                </div>

                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link"
                >
                  {t.visitSite}
                  <svg className="link-icon" viewBox="0 0 24 24">
                    <path d="M14,3V5H17.59L7.76,14.83L9.17,16.24L19,6.41V10H21V3M19,19H5V5H12V3H5C3.89,3 3,3.9 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V12H19V19Z" />
                  </svg>
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
