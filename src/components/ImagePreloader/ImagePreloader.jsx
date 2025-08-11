// components/ImagePreloader.jsx
import { useState, useEffect } from "react";
import PropTypes from "prop-types";

export const ImagePreloader = ({ imageUrls, children, fallback = null }) => {
  const [loadedCount, setLoadedCount] = useState(0);

  useEffect(() => {
    let mounted = true;
    const totalImages = imageUrls.length;

    const handleLoad = () => {
      if (mounted) {
        setLoadedCount((prev) => prev + 1);
      }
    };

    const images = imageUrls.map((url) => {
      const img = new Image();
      img.src = url;
      img.onload = handleLoad;
      img.onerror = handleLoad; // También cuenta como cargada si hay error
      return img;
    });

    // Timeout de seguridad
    const timeout = setTimeout(() => {
      if (mounted) {
        setLoadedCount(totalImages);
      }
    }, 10000); // 10 segundos máximo

    return () => {
      mounted = false;
      clearTimeout(timeout);
      images.forEach((img) => {
        img.onload = null;
        img.onerror = null;
      });
    };
  }, [imageUrls]);

  const allLoaded = loadedCount >= imageUrls.length;

  if (!allLoaded) {
    return (
      fallback || (
        <div className="loading-screen">
          <div className="spinner"></div>
          <p>Cargando {Math.round((loadedCount / imageUrls.length) * 100)}%</p>
        </div>
      )
    );
  }

  return children;
};

ImagePreloader.propTypes = {
  imageUrls: PropTypes.arrayOf(PropTypes.string).isRequired,
  children: PropTypes.node.isRequired,
  fallback: PropTypes.node,
};
