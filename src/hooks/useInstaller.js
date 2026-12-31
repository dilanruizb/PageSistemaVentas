import { useEffect, useState } from "react";
import { installer } from "../data/content";

let request;

function fetchLatest() {
  request ??= fetch(`https://api.github.com/repos/${installer.repo}/releases/latest`)
    .then((response) => (response.ok ? response.json() : Promise.reject(new Error(response.status))))
    .then((release) => {
      const asset = release.assets.find((item) => /^SistemaVentas-Setup-.*\.exe$/.test(item.name));
      if (!asset) return installer.fallback;
      return {
        version: release.tag_name.replace(/^v/, ""),
        url: asset.browser_download_url,
        sizeMb: Math.round(asset.size / 1e6),
      };
    })
    .catch(() => installer.fallback);
  return request;
}

// Última versión publicada del instalador. Mientras carga, o si GitHub no responde, usa la de respaldo.
function useInstaller() {
  const [data, setData] = useState(installer.fallback);
  useEffect(() => {
    let active = true;
    fetchLatest().then((latest) => active && setData(latest));
    return () => {
      active = false;
    };
  }, []);
  return data;
}

export default useInstaller;
