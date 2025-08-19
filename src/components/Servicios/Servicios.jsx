import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import imgdescription1 from "../../assets/images/p1.webp";
import imgdescription2 from "../../assets/images/p2.webp";
import imgdescription3 from "../../assets/images/p3.webp";

import imgdescription11 from "../../assets/images/p1-1.webp";
import imgdescription22 from "../../assets/images/p2-2.webp";
import imgdescription33 from "../../assets/images/p3-1.webp";

import img from "../../assets/images/carr1.webp";
import img1 from "../../assets/images/carr2.webp";
import img2 from "../../assets/images/carr3.webp";
import img3 from "../../assets/images/carr4.webp";
import img4 from "../../assets/images/carr13.webp";
import img5 from "../../assets/images/carr5.webp";
import img6 from "../../assets/images/carr6.webp";
import img7 from "../../assets/images/carr7.webp";
import img8 from "../../assets/images/carr8.webp";
import img9 from "../../assets/images/carr9.webp";
import img10 from "../../assets/images/carr10.webp";
import img11 from "../../assets/images/carr11.webp";
import img12 from "../../assets/images/carr12.webp";
import "../../styles/Servicios/servicios.css";

export const Servicios = ({ language }) => {
  const [expandedProject, setExpandedProject] = useState(null);
  const [activeTab, setActiveTab] = useState(0);

  const toggleDetails = (projectId) => {
    setExpandedProject(expandedProject === projectId ? null : projectId);
  };

  const services = {
    es: [
      {
        id: 1,
        title: "Landing Page Profesional",
        price: "$80",
        description: "Tu presencia digital perfecta para captar clientes",
        images: [imgdescription1, imgdescription11],
        details: "Desarrollo de landing pages optimizadas para conversión:",
        features: [
          "Diseño moderno y atractivo adaptable a todos los dispositivos",
          "Optimización para motores de búsqueda (SEO básico)",
          "Formulario de contacto integrado",
          "Velocidad de carga optimizada",
          "Integración con redes sociales",
          "Dominio y hosting básico integrado*",
          "Entrega en 3-5 días hábiles",
        ],
        offer:
          "Ideal para negocios que necesitan una presencia online rápida, efectiva y profesional para promocionar sus productos o servicios.",
        cta: "Solicitar Landing Page",
      },
      {
        id: 2,
        title: "Sitio Web Intermedio",
        price: "$200",
        description: "Una web completa para mostrar todos tus servicios",
        images: [imgdescription2, imgdescription22],
        details: "Desarrollo de sitios web multipágina con:",
        features: [
          "Hasta 5 páginas internas (Inicio, Servicios, Nosotros, Blog, Contacto)",
          "Panel administrativo para gestionar contenido",
          "Diseño 100% responsive y moderno",
          "Formularios avanzados de contacto",
          "Blog integrado con categorías",
          "Optimización SEO avanzada",
          "Google Analytics integrado",
          "Dominio y hosting integrado*",
          "Entrega en 7-10 días hábiles",
        ],
        offer:
          "Perfecto para empresas que necesitan una presencia web completa con capacidad de actualizar contenido regularmente.",
        cta: "Solicitar Sitio Web",
      },
      {
        id: 3,
        title: "Tienda Online E-commerce",
        price: "$300",
        description: "Comienza a vender tus productos en línea",
        images: [imgdescription3, imgdescription33],
        details: "Solución completa de comercio electrónico:",
        features: [
          "Catálogo de productos ilimitado con filtros avanzados",
          "Carrito de compras y proceso de checkout",
          "Pasarelas de pago integradas (Stripe, PayPal)",
          "Panel de administración completo",
          "Sistema de gestión de inventario",
          "Seguimiento de pedidos",
          "Cupones y descuentos personalizables",
          "Certificado SSL incluido",
          "Optimización SEO para productos",
          "Email automatizado de confirmación",
          "Dominio y hosting integrado*",
          "Entrega en 10-14 días hábiles",
        ],
        offer:
          "La solución ideal para emprendedores y negocios que desean expandir sus ventas al mundo digital con una plataforma segura y confiable.",
        cta: "Solicitar Tienda Online",
      },
    ],
    en: [
      {
        id: 1,
        title: "Professional Landing Page",
        price: "$80",
        description: "Your perfect digital presence to attract customers",
        images: [imgdescription1, imgdescription11],
        details: "Conversion-optimized landing page development:",
        features: [
          "Modern, attractive design adaptable to all devices",
          "Search engine optimization (basic SEO)",
          "Integrated contact form",
          "Optimized loading speed",
          "Social media integration",
          "Domain and basic hosting integrated*",
          "Delivery in 3-5 business days",
        ],
        offer:
          "Ideal for businesses that need a quick, effective and professional online presence to promote their products or services.",
        cta: "Request Landing Page",
      },
      {
        id: 2,
        title: "Intermediate Website",
        price: "$200",
        description: "A complete website to showcase all your services",
        images: [imgdescription2, imgdescription22],
        details: "Multi-page website development with:",
        features: [
          "Up to 5 internal pages (Home, Services, About, Blog, Contact)",
          "Administrative panel to manage content",
          "100% responsive and modern design",
          "Advanced contact forms",
          "Integrated blog with categories",
          "Advanced SEO optimization",
          "Integrated Google Analytics",
          "Domain and hosting integrated*",
          "Delivery in 7-10 business days",
        ],
        offer:
          "Perfect for companies that need a complete web presence with the ability to update content regularly.",
        cta: "Request Website",
      },
      {
        id: 3,
        title: "E-commerce Online Store",
        price: "$300",
        description: "Start selling your products online",
        images: [imgdescription3, imgdescription33],
        details: "Complete e-commerce solution:",
        features: [
          "Unlimited product catalog with advanced filters",
          "Shopping cart and checkout process",
          "Integrated payment gateways (Stripe, PayPal)",
          "Complete administration panel",
          "Inventory management system",
          "Order tracking",
          "Customizable coupons and discounts",
          "SSL certificate included",
          "SEO optimization for products",
          "Automated confirmation email",
          "Domain and hosting integrated*",
          "Delivery in 10-14 business days",
        ],
        offer:
          "The ideal solution for entrepreneurs and businesses that want to expand their sales to the digital world with a secure and reliable platform.",
        cta: "Request Online Store",
      },
    ],
  };

  const designSamples = [
    [img, img1, img2, img3, img4],
    [img5, img6, img7, img8],
    [img9, img10, img11, img12],
  ];

  const texts = {
    title:
      language === "es" ? "Servicios Profesionales" : "Professional Services",
    subtitle:
      language === "es"
        ? "Soluciones web a medida para impulsar tu negocio"
        : "Custom web solutions to boost your business",
    pricing: language === "es" ? "Precios" : "Pricing",
    features: language === "es" ? "Características" : "Features",
    designsTitle:
      language === "es"
        ? "Variedad de Diseños para tu "
        : "Variety of Designs for your Project",
    designsHighlight: language === "es" ? "Proyecto" : "Project",
    designsDescription:
      language === "es"
        ? "Selecciona entre múltiples estilos y diseños modernos para tu sitio web. Cada diseño es completamente personalizable para adaptarse a tu marca y necesidades."
        : "Choose from multiple modern styles and designs for your website. Each design is fully customizable to fit your brand and needs.",
    designFeatures:
      language === "es"
        ? [
            "Diseños responsivos que se adaptan a cualquier dispositivo",
            "Estilos modernos y minimalistas",
            "Efectos de animación sutiles para mejor experiencia de usuario",
            "Paletas de colores personalizables",
            "Tipografías modernas y legibles",
          ]
        : [
            "Responsive designs that adapt to any device",
            "Modern and minimalist styles",
            "Subtle animation effects for better user experience",
            "Customizable color palettes",
            "Modern and readable typography",
          ],
    included: language === "es" ? "Incluye:" : "Includes:",
    disclaimer:
      language === "es"
        ? "*Dominio y hosting básico incluido. Precios de renovación pueden variar."
        : "*Basic domain and hosting included. Renewal prices may vary.",
  };

  // Animaciones
  const cardAnimation = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
    hover: {
      y: -10,
      boxShadow: "0 20px 40px rgba(0,0,0,0.15)",
    },
  };

  const imageAnimation = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.8 },
    },
  };

  // Componente de Carrusel Automático
  const AutoCarousel = ({ images, direction = "right", speed = 10 }) => {
    const extendedImages =
      direction === "right"
        ? [...images, ...images, images[0]]
        : [images[images.length - 1], ...images, ...images];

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

    return (
      <div className="auto-carousel-container">
        <motion.div
          className="auto-carousel-track"
          animate={{
            x:
              direction === "right"
                ? ["0%", `-${100 * (images.length / extendedImages.length)}%`]
                : [
                    `${100 * (1 / extendedImages.length)}%`,
                    `-${(100 * (images.length - 1)) / extendedImages.length}%`,
                  ],
          }}
          transition={{
            ease: "linear",
            duration: speed,
            repeat: Infinity,
            repeatType: "loop",
          }}
        >
          {extendedImages.map((img, index) => (
            <motion.div
              key={`${index}-${img}`}
              className="auto-carousel-slide"
              style={{
                backgroundImage: `url(${img})`,
                transform: `rotateZ(${
                  direction === "right" ? "2deg" : "-2deg"
                })`,
              }}
            />
          ))}
        </motion.div>
      </div>
    );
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

  return (
    <section id="servicios" className="services">
      {/* Esferas en movimiento con animación */}
      <motion.div
        className="moving-sphere sphere-1"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.6 }}
        transition={{ duration: 1 }}
      />
      <motion.div
        className="moving-sphere sphere-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.4 }}
        transition={{ duration: 1, delay: 0.3 }}
      />
      <motion.div
        className="moving-sphere sphere-3"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.3 }}
        transition={{ duration: 1, delay: 0.6 }}
      />

      <motion.div
        className="services-container"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
      >
        <motion.div className="services-header">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {texts.title}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="services-subtitle"
          >
            {texts.subtitle}
          </motion.p>
        </motion.div>

        <div className="contenedor">
          <motion.div
            className="services-grid"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            {services[language].map((service, index) => (
              <motion.div
                key={service.id}
                className={`service-card ${
                  expandedProject === service.id ? "expanded" : ""
                }`}
                style={{
                  height: expandedProject === service.id ? "auto" : "500px",
                  overflow: "hidden",
                }}
                variants={cardAnimation}
                initial="hidden"
                whileInView="visible"
                whileHover="hover"
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.15,
                }}
              >
                <div className="service-card-header">
                  <motion.div
                    className="service-images"
                    variants={imageAnimation}
                  >
                    <motion.img
                      src={service.images[0]}
                      alt={`Screenshot 1 of ${service.title}`}
                      className="main-image"
                      whileHover={{ scale: 1.02 }}
                      transition={{ duration: 0.3 }}
                    />
                    <motion.img
                      src={service.images[1]}
                      alt={`Screenshot 2 of ${service.title}`}
                      className="secondary-image"
                      whileHover={{ scale: 1.02 }}
                      transition={{ duration: 0.3 }}
                    />
                  </motion.div>

                  <div className="service-price-tag">
                    <span className="price">{service.price}</span>
                    <span className="price-label">
                      {language === "es" ? "Desde" : "From"}
                    </span>
                  </div>
                </div>

                <motion.div
                  className="service-content"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.6 }}
                >
                  <motion.h3
                    whileHover={{ color: "#4a6cf7" }}
                    transition={{ duration: 0.3 }}
                  >
                    {service.title}
                  </motion.h3>
                  <motion.p
                    className="short-description"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5 }}
                  >
                    {service.description}
                  </motion.p>

                  <AnimatePresence>
                    {expandedProject === service.id && (
                      <motion.div
                        className="full-details"
                        initial={{ opacity: 0, height: 0, y: -10 }}
                        animate={{
                          opacity: 1,
                          height: "auto",
                          y: 0,
                        }}
                        exit={{
                          opacity: 0,
                          height: 0,
                          y: -10,
                        }}
                        transition={{
                          height: { duration: 0.4, ease: "easeOut" },
                          opacity: { duration: 0.3, ease: "easeInOut" },
                          y: { duration: 0.4, ease: "easeOut" },
                        }}
                        style={{ overflow: "hidden" }}
                      >
                        <motion.p
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ duration: 0.3, delay: 0.2 }}
                          className="details-intro"
                        >
                          {service.details}
                        </motion.p>
                        <motion.ul
                          className="features-list"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ duration: 0.3, delay: 0.3 }}
                        >
                          {service.features.map((feature, index) => (
                            <motion.li
                              key={index}
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{
                                duration: 0.3,
                                delay: 0.4 + index * 0.05,
                              }}
                            >
                              {feature}
                            </motion.li>
                          ))}
                        </motion.ul>
                        <motion.p
                          className="offer-text"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ duration: 0.3, delay: 0.6 }}
                        >
                          {service.offer}
                        </motion.p>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="service-actions">
                    <motion.button
                      onClick={() => toggleDetails(service.id)}
                      whileHover={{
                        backgroundColor: "#4a6cf7",
                        color: "white",
                      }}
                      whileTap={{ scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      className="details-btn"
                    >
                      {expandedProject === service.id
                        ? language === "es"
                          ? "Ver menos"
                          : "Show less"
                        : language === "es"
                        ? "Ver detalles"
                        : "View details"}
                    </motion.button>

                    <motion.button
                      whileHover={{
                        backgroundColor: "#4a6cf7",
                        transform: "translateY(-2px)",
                        boxShadow: "0 5px 15px rgba(74, 108, 247, 0.4)",
                      }}
                      whileTap={{ scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      className="cta-btn"
                      onClick={(e) => handleLinkClick(e, "contacto")}
                    >
                      {service.cta}
                    </motion.button>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>

          <motion.p
            className="pricing-disclaimer"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            {texts.disclaimer}
          </motion.p>
        </div>
      </motion.div>

      {/* Nueva sección de diseños con carruseles automáticos */}
      <motion.div
        className="designs-section"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="designs-container">
          <div className="designs-description">
            <motion.h2
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="designs-title"
            >
              {texts.designsTitle} <br />{" "}
              <span className="text-blue">{texts.designsHighlight}</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              {texts.designsDescription}
            </motion.p>
            <motion.ul
              className="design-features"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              {texts.designFeatures.map((feature, index) => (
                <motion.li
                  key={index}
                  initial={{ x: -20, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.7 + index * 0.1 }}
                >
                  {feature}
                </motion.li>
              ))}
            </motion.ul>
          </div>

          {/* Contenedor de carruseles con nuevo diseño */}
          <div className="auto-carousels-wrapper">
            <div className="auto-carousels-frame">
              {/* Carrusel superior - derecha */}
              <div className="auto-carousel-wrapper top-carousel">
                <AutoCarousel
                  images={designSamples[0]}
                  direction="right"
                  speed={15}
                />
              </div>

              {/* Carrusel central - izquierda */}
              <div className="auto-carousel-wrapper middle-carousel">
                <AutoCarousel
                  images={designSamples[1]}
                  direction="left"
                  speed={20}
                />
              </div>

              {/* Carrusel inferior - derecha */}
              <div className="auto-carousel-wrapper bottom-carousel">
                <AutoCarousel
                  images={designSamples[2]}
                  direction="right"
                  speed={18}
                />
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};
