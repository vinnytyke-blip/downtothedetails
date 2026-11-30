import React from "react";
import { Box, Button, Typography } from "@mui/material";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import { instaphoto, tiktok } from "../../assets";

const importAll = (r) =>
  r.keys().reduce((acc, item) => {
    acc[item.replace("./", "")] = r(item);
    return acc;
  }, {});

export const heroTextureImports = importAll(
  require.context("../../assets/herophotos", false, /\.(png|jpe?g|svg)$/)
);

const featuredPhotos = [
  { src: require("../../assets/herophotos/IMG_7868.jpeg"), alt: "Detailed black Harley-Davidson tank and engine" },
  { src: require("../../assets/herophotos/harley pic 3 for website.webp"), alt: "Red motorcycle with polished chrome" },
  { src: require("../../assets/herophotos/harley pic 11 for website.webp"), alt: "Custom turquoise motorcycle" },
  { src: require("../../assets/herophotos/harley pic 5 for website.webp"), alt: "Custom painted motorcycle tank and engine" },
  { src: require("../../assets/herophotos/harley pic 1 for website.webp"), alt: "Harley-Davidson detailing portfolio" },
  { src: require("../../assets/herophotos/harley pic 2 for website.webp"), alt: "Harley-Davidson detailing portfolio" },
  { src: require("../../assets/herophotos/harley pic 4 for website.webp"), alt: "Harley-Davidson detailing portfolio" },
  { src: require("../../assets/herophotos/harley pic 6 for website.webp"), alt: "Harley-Davidson detailing portfolio" },
  { src: require("../../assets/herophotos/harley pic 7 for website.webp"), alt: "Harley-Davidson detailing portfolio" },
  { src: require("../../assets/herophotos/harley pic 8 for website.webp"), alt: "Harley-Davidson detailing portfolio" },
  { src: require("../../assets/herophotos/harley pic 9 for website.webp"), alt: "Harley-Davidson detailing portfolio" },
  { src: require("../../assets/herophotos/harley pic 10 for website.webp"), alt: "Harley-Davidson detailing portfolio" },
  { src: require("../../assets/herophotos/IMG_7762.jpeg"), alt: "Harley-Davidson engine and tank detail" }
];

const renderArrow = (direction) => (onClick, hasArrow, label) => hasArrow && (
  <Box component="button" type="button" onClick={onClick} aria-label={label}
    sx={{ position: "absolute", zIndex: 3, top: "50%", transform: "translateY(-50%)",
      [direction]: 16, width: "48px", height: "48px", borderRadius: "50%",
      border: "1px solid rgba(255,255,255,.65)", bgcolor: "rgba(0,0,0,.65)",
      color: "#fff", display: "grid", placeItems: "center", cursor: "pointer",
      "&:hover": { bgcolor: "rgba(0,0,0,.9)" },
      "&:focus-visible": { outline: "3px solid white", outlineOffset: 3 } }}>
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d={direction === "left" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </Box>
);

const MainCarousel = () => (
  <Box id="top" component="section" sx={{
    display: "grid", gridTemplateColumns: { xs: "1fr", md: "46% 54%" },
    minHeight: { xs: "auto", md: "100vh" }, pt: "80px",
    bgcolor: "#111", color: "#fff", boxSizing: "border-box"
  }}>
    <Box sx={{ display: "flex", flexDirection: "column", justifyContent: "center",
      alignItems: { xs: "center", md: "flex-start" }, textAlign: { xs: "center", md: "left" },
      px: { xs: 3, md: 5, lg: 7 }, py: { xs: 4, md: 6 }, gap: 2 }}>
      <Typography component="p" sx={{ fontSize: 12, letterSpacing: 2, color: "#ddd" }}>
        DOWN TO THE DETAILS LLC
      </Typography>
      <Typography component="h1" sx={{ fontSize: { xs: 32, sm: 42, md: 44, lg: 56 },
        fontWeight: 700, lineHeight: 1.12, color: "#fff" }}>
        Premium Mobile Motorcycle &amp; Auto Detailing
      </Typography>
      <Typography sx={{ fontSize: { xs: 15, md: 17 }, lineHeight: 1.7, color: "#ddd" }}>
        Specializing in Harley-Davidson motorcycles. Professional detailing delivered to your home or business across Phoenix, Scottsdale and Tempe.
      </Typography>
      <Box>
        <Typography aria-label="5 stars" sx={{ color: "#f2c66d", fontSize: 24, letterSpacing: 4 }}>★★★★★</Typography>
        <Typography sx={{ fontSize: 14, color: "#fff" }}>5.0 Google Rating · 84 Reviews</Typography>
      </Box>
      <Button component="a" href="https://calendly.com/down2the_detail/estimate?month=2023-07"
        target="_blank" rel="noopener noreferrer" variant="contained"
        sx={{ bgcolor: "#fff", color: "#111", borderRadius: 0, py: 1.8, px: 4,
          fontWeight: 700, width: { xs: "100%", sm: "auto" }, "&:hover": { bgcolor: "#ddd" } }}>
        Book Your Detail
      </Button>
      <Button component="a" href="#services" sx={{ color: "#fff", textDecoration: "underline" }}>
        Explore Our Services
      </Button>
      <Box sx={{ display: "flex", gap: 2 }}>
        <a href="https://www.instagram.com/down2the_detail/?igshid=YmMyMTA2M2Y%3D" target="_blank" rel="noopener noreferrer"><img src={instaphoto} alt="Instagram" width="28" height="28" /></a>
        <a href="https://www.tiktok.com/@down2detail602?_t=ZT-8sKM2PkNRLa&_r=1" target="_blank" rel="noopener noreferrer"><img src={tiktok} alt="TikTok" width="28" height="28" /></a>
      </Box>
    </Box>
    <Box sx={{ minWidth: 0, overflow: "hidden" }}>
      <Carousel infiniteLoop showThumbs={false} showIndicators={true} showStatus={false} autoPlay interval={6000} renderArrowPrev={renderArrow("left")} renderArrowNext={renderArrow("right")}>
        {featuredPhotos.map((photo, index) => (
          <Box key={index} sx={{ height: { xs: 300, sm: 420, md: "calc(100vh - 80px)" }, minHeight: { xs: 0, md: 520 } }}>
            <img src={photo.src} alt={photo.alt} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </Box>
        ))}
      </Carousel>
    </Box>
  </Box>
);

export default MainCarousel;
