import React from "react";
import { Box, Button, Typography } from "@mui/material";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import { Link } from "react-router-dom";
import useMediaQuery from "@mui/material/useMediaQuery";

const importAll = (r) =>
  r.keys().reduce((acc, item) => {
    acc[item.replace("./", "")] = r(item);
    return acc;
  }, {});

export const heroTextureImports = importAll(
  require.context("../../assets/herophotos", false, /\.(png|jpe?g|svg)$/)
);

const featuredPhotos = [
  { src: require("../../assets/herophotos/harley-before-after.webp"), alt: "Harley-Davidson before and after detailing", caption: "Before / After — engine restoration" },
  { src: require("../../assets/herophotos/harley-red-chrome.webp"), alt: "Detailed red Harley-Davidson with polished chrome", caption: "Paint and chrome finish" },
  { src: require("../../assets/herophotos/harley-foam-wash.webp"), alt: "Harley-Davidson professional foam wash", caption: "Deep cleaning in progress" },
  { src: "/harley-8191.webp", alt: "Finished blue custom Harley-Davidson", caption: "Finished custom Harley-Davidson" }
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

const gold = "#e9b45b";
const motion = {
  transition: "transform 180ms ease, background-color 180ms ease",
  "&:hover": { transform: "translateY(-2px)" },
  "&:focus-visible": { outline: "3px solid #fff", outlineOffset: 4 },
  "@media (prefers-reduced-motion: reduce)": { animation: "none", transition: "none", "&:hover": { transform: "none" } },
};
const attention = {
  animation: "heroAttention 1.8s ease-in-out 3",
  "@keyframes heroAttention": {
    "0%, 100%": { boxShadow: "0 0 0 0 rgba(233,180,91,0)" },
    "50%": { boxShadow: "0 0 0 6px rgba(233,180,91,.3)" },
  },
};
export const FramedPhotoCarousel = ({ photos, dark = true, keyboardArrows = false }) => {
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const [playing, setPlaying] = React.useState(true);
  return (
      <Box sx={{ minWidth: 0, width: "100%", maxWidth: 710, mx: "auto" }}>
        <Box sx={{ p: "6px", boxSizing: "border-box", border: "1px solid #777", bgcolor: "#080808", boxShadow: "0 12px 30px rgba(0,0,0,.35)" }}>
          <Carousel infiniteLoop showThumbs={false} showIndicators={true} showStatus={false} autoPlay={playing && !reducedMotion} interval={6000} renderArrowPrev={renderArrow("left")} renderArrowNext={renderArrow("right")} useKeyboardArrows={keyboardArrows} stopOnHover>
            {photos.map((photo, index) => (
              <Box key={index} sx={{ bgcolor: "#080808", pb: 3 }}>
                <Box component="img" src={photo.src} alt={photo.alt} sx={{ display: "block", width: "100%", aspectRatio: { xs: "4 / 3", md: "5 / 4" }, height: "auto", maxHeight: { md: "min(560px, 68vh)" }, objectFit: "cover", objectPosition: photo.position || "center" }} />
                <Typography sx={{ py: 1, color: "#ddd", fontSize: 12, letterSpacing: 1 }}>{photo.caption}</Typography>
              </Box>
            ))}
          </Carousel>
        </Box>
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mt: 1 }}>
          <Typography sx={{ color: dark ? "#bbb" : "#555", fontSize: 11, letterSpacing: 1.5 }}>REAL WORK · REAL RESULTS</Typography>
          {!reducedMotion && <Button onClick={() => setPlaying(!playing)} sx={{ color: dark ? gold : "#333", fontSize: 11 }}>{playing ? "Pause slideshow" : "Play slideshow"}</Button>}
        </Box>
      </Box>
  );
};

const MainCarousel = () => {
  return (
  <Box id="top" component="section" sx={{ pt: "80px", bgcolor: "#111", color: "#fff" }}>
    <Box sx={{ width: "100%", maxWidth: 1600, boxSizing: "border-box", mx: "auto", px: { xs: "20px", md: "48px", lg: "64px" }, py: { xs: 4, md: 5 }, display: "grid", gridTemplateColumns: { xs: "1fr", md: "minmax(0, 0.8fr) minmax(0, 1.2fr)" }, alignItems: "center", gap: { xs: 4, md: 6 } }}>
      <Box sx={{ minWidth: 0, textAlign: { xs: "center", md: "left" } }}>
        <Typography sx={{ fontSize: 12, fontWeight: 700, letterSpacing: 2.5, color: "#fff", mb: 2 }}>DOWN TO THE DETAILS LLC</Typography>
        <Typography component="h1" sx={{ fontSize: { xs: 32, sm: 38, md: 44, lg: 50 }, fontWeight: 750, lineHeight: 1.12, mb: 2.5 }}>
          Detailing done right.<br/><Box component="span" sx={{ color: "#fff" }}>At your location.</Box>
        </Typography>
        <Typography sx={{ fontSize: { xs: 15, md: 17 }, lineHeight: 1.8, color: "#ddd", maxWidth: 540, mb: 2.5 }}>
          Professional mobile detailing for motorcycles, cars, SUVs and trucks. Specialized Harley-Davidson care, delivered to your home or business across Tempe, Phoenix and Scottsdale.
        </Typography>
        <Box sx={{ mb: 3 }}>
          <Typography aria-label="5 stars" sx={{ color: gold, fontSize: 22, letterSpacing: 3 }}>★★★★★</Typography>
          <Typography sx={{ fontSize: 14, color: "#ddd" }}>5.0 Google Rating · 84 Reviews</Typography>
        </Box>
        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1.5, justifyContent: { xs: "center", md: "flex-start" } }}>
          <Button href="https://calendly.com/down2the_detail/estimate" target="_blank" rel="noopener noreferrer" sx={{ ...attention, ...motion, bgcolor: gold, color: "#111", fontWeight: 800, letterSpacing: 1, borderRadius: 1, minHeight: 54, px: 3, "&:hover": { bgcolor: "#f4c97f", transform: "translateY(-2px)" } }}>Book Your Detail →</Button>
          <Button component={Link} to="/#services" sx={{ ...motion, color: "#fff", border: "1px solid #777", borderRadius: 1, minHeight: 54, px: 2, fontWeight: 700, "&:hover": { borderColor: gold, color: gold } }}>Choose Your Service ↓</Button>
        </Box>
        <Box sx={{ mt: 3.5 }}>
          <Typography sx={{ color: "#ddd", fontSize: 12, letterSpacing: 2, fontWeight: 700, mb: 1.5 }}>FOLLOW OUR WORK</Typography>
          <Box sx={{ display: "flex", flexWrap: "wrap", justifyContent: { xs: "center", md: "flex-start" }, gap: 3 }}>
            {[["Instagram", "@down2the_detail", "https://www.instagram.com/down2the_detail/"], ["TikTok", "@down2detail602", "https://www.tiktok.com/@down2detail602"]].map(([name, handle, url]) => (
              <Box key={name} component="a" href={url} target="_blank" rel="noopener noreferrer" aria-label={name + " " + handle} sx={{ ...motion, display: "inline-flex", alignItems: "center", gap: 1.2, color: "#fff", textDecoration: "none", py: 1, "&:hover": { color: gold, transform: "translateY(-2px)" }, "&:hover .social-arrow": { transform: "translate(2px,-2px)" } }}>
                <Box sx={{ display: "grid", placeItems: "center", width: 44, height: 44, borderRadius: "50%", bgcolor: "#fff", color: "#111", ...attention, "@media (prefers-reduced-motion: reduce)": { animation: "none" } }}>
                  {name === "Instagram" ? <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="2"/><circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2"/><circle cx="17.5" cy="6.5" r="1.2" fill="currentColor"/></svg> : <svg width="25" height="25" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14 2h3c.3 2.4 1.7 4 4 4.3v3a8 8 0 0 1-4-1.4v8a6 6 0 1 1-6-6v3a3 3 0 1 0 3 3V2z"/></svg>}
                </Box>
                <Box sx={{ textAlign: "left" }}><Typography sx={{ fontWeight: 700, fontSize: 15 }}>{name} <Box className="social-arrow" component="span" aria-hidden="true" sx={{ display: "inline-flex", verticalAlign: "middle", transition: "transform .2s", color: gold }}><svg width="13" height="13" viewBox="0 0 16 16" fill="none"><path d="M4 12L12 4M5 4h7v7" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/></svg></Box></Typography><Typography sx={{ fontSize: 12, color: "#ccc" }}>{handle}</Typography></Box>
              </Box>
            ))}
          </Box>
        </Box>
      </Box>
      <FramedPhotoCarousel photos={featuredPhotos} keyboardArrows />
    </Box>
  </Box>
  );
};

export default MainCarousel;
