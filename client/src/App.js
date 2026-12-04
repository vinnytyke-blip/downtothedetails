
import { useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import { Box } from "@mui/material";
import MainCarousel from "./scenes/home/MainCarousel";
import Testimonials from "./scenes/home/Testimonials";
import AutomotiveServices from "./scenes/home/Services";
import ServiceSelection from "./scenes/home/ServiceSelection";
import MotorcycleServices from "./scenes/home/MotorcycleServices";
import About from "./scenes/home/About";
import NavBar from "./scenes/global/Navbar";
import Footer from "./scenes/global/Footer";
import { Contact } from "./scenes/home/Contact";
import seo from "./seo.json";

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

const RouteMetadata = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const route = pathname.replace(/\/$/, "") || "/";
    const page = seo[route];
    if (!page) return;
    const origin = "https://www.downtothedetailsllc.com";
    const update = (selector, attribute, value) => {
      document.head.querySelector(selector)?.setAttribute(attribute, value);
    };
    document.title = page.title;
    update('meta[name="description"]', "content", page.description);
    update('link[rel="canonical"]', "href", origin + route);
    update('meta[property="og:title"]', "content", page.title);
    update('meta[property="og:description"]', "content", page.description);
    update('meta[property="og:url"]', "content", origin + route);
    update('meta[property="og:image"]', "content", origin + page.image);
  }, [pathname]);

  return null;
};

const HomePage = () => {
  return (
    <>
      <MainCarousel />
      <Box position="relative" zIndex={2} bgcolor="white">
        <ServiceSelection />
        <About />
        <Testimonials />
        <Contact />
        <Footer />
      </Box>
    </>
  );
};

const MotorcyclePage = () => {
  return (
    <Box
      sx={{
        paddingTop: "80px",
        backgroundColor: "#fff",
        minHeight: "100vh",
      }}
    >
      <MotorcycleServices />
      <Footer />
    </Box>
  );
};

const AutomotivePage = () => {
  return (
    <Box sx={{ paddingTop: "80px", backgroundColor: "#fff", minHeight: "100vh" }}>
      <AutomotiveServices />
      <Testimonials />
      <Contact />
      <Footer />
    </Box>
  );
};

function App() {
  return (
    <div className="app">
      <BrowserRouter>
        <NavBar />
        <ScrollToTop />
        <RouteMetadata />

        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/automotive-detailing" element={<AutomotivePage />} />
          <Route
            path="/motorcycle-detailing"
            element={<MotorcyclePage />}
          />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
