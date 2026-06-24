import { useEffect } from "react";
import { AppRouter } from "./routes/AppRouter";

function App() {
  useEffect(() => {
    const setVH = () => {
      const vh = window.visualViewport?.height || window.innerHeight;

      document.documentElement.style.setProperty("--vh", `${vh}px`);
    };

    setVH();

    window.visualViewport?.addEventListener("resize", setVH);

    window.addEventListener("orientationchange", setVH);

    return () => {
      window.visualViewport?.removeEventListener("resize", setVH);

      window.removeEventListener("orientationchange", setVH);
    };
  }, []);
  return <AppRouter />;
}

export default App;
