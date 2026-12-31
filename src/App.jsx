import { Route, Routes } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import MobileBar from "./components/MobileBar";
import ScrollManager from "./components/ScrollManager";
import { legal } from "./data/content";
import Home from "./pages/Home";
import Legal from "./pages/Legal";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <>
      <ScrollManager />
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        {legal.pages.map((page) => (
          <Route key={page.path} path={page.path} element={<Legal page={page} />} />
        ))}
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
      <MobileBar />
    </>
  );
}

export default App;
