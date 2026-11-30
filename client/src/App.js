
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
import Services from "./scenes/home/Services";
import MotorcycleServices from "./scenes/home/MotorcycleServices";
import Quote from "./scenes/home/Quote";
import About from "./scenes/home/About";
import NavBar from "./scenes/global/Navbar";
import Footer from "./scenes/global/Footer";
import { Contact } from "./scenes/home/Contact";

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

const HomePage = () => {
  return (
    <>
      <MainCarousel />
      <Box position="relative" zIndex={2} bgcolor="white">
        <Services />
        <Quote />
        <About />
        <Testimonials />
        <Contact />
        <Footer />
      </Box>
    </>
  );
};

const MotorcyclePage = () => {
  useEffect(() => {
    const previousTitle = document.title;

    document.title =
      "Mobile Harley-Davidson Detailing | Phoenix, Scottsdale & Tempe | DTTD";

    return () => {
      document.title = previousTitle;
    };
  }, []);

  return (
    <Box
      sx={{
        paddingTop: "80px",
        backgroundColor: "#fff",
        minHeight: "100vh",
      }}
    >
      <MotorcycleServices />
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

        <Routes>
          <Route path="/" element={<HomePage />} />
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
