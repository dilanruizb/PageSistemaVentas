import { useEffect } from "react";
import { site } from "../data/content";

function usePageTitle(title) {
  useEffect(() => {
    document.title = title;
    return () => {
      document.title = site.title;
    };
  }, [title]);
}

export default usePageTitle;
