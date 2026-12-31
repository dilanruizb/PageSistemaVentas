// Captura del sistema: usa la versión de 800 px en pantallas chicas.
function Screenshot({ image, sizes = "(min-width: 960px) 50vw, 92vw", eager = false, className = "" }) {
  return (
    <img
      src={`/capturas/${image.name}.webp`}
      srcSet={`/capturas/${image.name}-800.webp 800w, /capturas/${image.name}.webp ${image.width}w`}
      sizes={sizes}
      width={image.width}
      height={image.height}
      alt={image.alt ?? `Pantalla ${image.title}`}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : "auto"}
      className={`screenshot ${className}`}
    />
  );
}

export default Screenshot;
