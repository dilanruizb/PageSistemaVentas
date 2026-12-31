import { useSyncExternalStore } from "react";

const { userAgent, maxTouchPoints } = navigator;
const isWindows = /Windows NT/.test(userAgent);
// El iPad se presenta como una Mac: se lo reconoce porque tiene pantalla táctil.
const isMobileDevice = /Android|iPhone|iPad|iPod|Mobile/i.test(userAgent) || (/Macintosh/.test(userAgent) && maxTouchPoints > 1);
const narrow = window.matchMedia("(max-width: 599px)");

const subscribe = (onChange) => {
  narrow.addEventListener("change", onChange);
  return () => narrow.removeEventListener("change", onChange);
};

// "movil": celular, tablet o ventana angosta. "windows": puede instalar el programa. "otro": Mac o Linux.
function useDevice() {
  const isNarrow = useSyncExternalStore(subscribe, () => narrow.matches);
  if (isMobileDevice || isNarrow) return "movil";
  return isWindows ? "windows" : "otro";
}

export default useDevice;
