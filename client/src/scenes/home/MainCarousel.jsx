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
const MainCarousel = () => {
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const [playing, setPlaying] = React.useState(true);
  return (
  <Box id="top" component="section" sx={{ pt: "80px", bgcolor: "#111", color: "#fff" }}>
    <Box sx={{ maxWidth: 1440, mx: "auto", px: { xs: 3, md: 5 }, py: { xs: 4, md: 6 }, display: "grid", gridTemplateColumns: { xs: "1fr", md: "minmax(0, 0.9fr) minmax(0, 1.1fr)" }, alignItems: "center", gap: { xs: 4, md: 6 } }}>
      <Box sx={{ minWidth: 0, textAlign: { xs: "center", md: "left" } }}>
        <Typography sx={{ fontSize: 12, fontWeight: 700, letterSpacing: 2.5, color: gold, mb: 2 }}>DOWN TO THE DETAILS LLC</Typography>
        <Typography component="h1" sx={{ fontSize: { xs: 32, sm: 38, md: 44, lg: 50 }, fontWeight: 750, lineHeight: 1.12, mb: 2.5 }}>
          Detailing done right.<br/><Box component="span" sx={{ color: gold }}>At your location.</Box>
        </Typography>
        <Typography sx={{ fontSize: { xs: 15, md: 17 }, lineHeight: 1.8, color: "#ddd", maxWidth: 540, mb: 2.5 }}>
          Specialized Harley-Davidson and automotive detailing, delivered to your home or business across Phoenix, Scottsdale and Tempe.
        </Typography>
        <Box sx={{ mb: 3 }}>
          <Typography aria-label="5 stars" sx={{ color: gold, fontSize: 22, letterSpacing: 3 }}>★★★★★</Typography>
          <Typography sx={{ fontSize: 14, color: "#ddd" }}>5.0 Google Rating · 84 Reviews</Typography>
        </Box>
        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1.5, justifyContent: { xs: "center", md: "flex-start" } }}>
          <Button href="https://calendly.com/down2the_detail/estimate" target="_blank" rel="noopener noreferrer" sx={{ ...attention, ...motion, bgcolor: gold, color: "#111", fontWeight: 800, letterSpacing: 1, borderRadius: 1, minHeight: 54, px: 3, "&:hover": { bgcolor: "#f4c97f", transform: "translateY(-2px)" } }}>Book Your Detail →</Button>
          <Button component={Link} to="/#services" sx={{ ...motion, color: "#fff", border: "1px solid #777", borderRadius: 1, minHeight: 54, px: 2, fontWeight: 700, "&:hover": { borderColor: gold, color: gold } }}>Explore Services ↓</Button>
        </Box>
        <Box sx={{ mt: 4, pt: 2.5, borderTop: "1px solid #383838" }}>
          <Typography sx={{ color: "#ddd", fontSize: 12, letterSpacing: 2, fontWeight: 700, mb: 1.5 }}>FOLLOW OUR WORK</Typography>
          <Box sx={{ display: "flex", flexWrap: "wrap", justifyContent: { xs: "center", md: "flex-start" }, gap: 1.5 }}>
            {[["Instagram", "@down2the_detail", "https://www.instagram.com/down2the_detail/"], ["TikTok", "@down2detail602", "https://www.tiktok.com/@down2detail602"]].map(([name, handle, url]) => (
              <Box key={name} component="a" href={url} target="_blank" rel="noopener noreferrer" sx={{ ...attention, ...motion, display: "flex", alignItems: "center", gap: 1.5, textAlign: "left", textDecoration: "none", color: "#fff", border: "1px solid #666", borderRadius: 1, px: 2, py: 1.2, bgcolor: "#202020", "&:hover": { borderColor: gold, bgcolor: "#303030", transform: "translateY(-2px)" } }}>
                <Box><Typography sx={{ fontWeight: 700, fontSize: 14 }}>{name}</Typography><Typography sx={{ fontSize: 12, color: "#ddd" }}>{handle}</Typography></Box>
                <Box component="span" aria-hidden="true" sx={{ color: gold, fontSize: 21 }}>↗</Box>
              </Box>
            ))}
          </Box>
        </Box>
      </Box>
      <Box sx={{ minWidth: 0, width: "100%", maxWidth: 660, mx: "auto" }}>
        <Box sx={{ p: { xs: 0.75, md: 1.25 }, border: "1px solid #666", bgcolor: "#080808", boxShadow: "0 12px 30px rgba(0,0,0,.35)" }}>
          <Carousel infiniteLoop showThumbs={false} showIndicators={true} showStatus={false} autoPlay={playing && !reducedMotion} interval={6000} renderArrowPrev={renderArrow("left")} renderArrowNext={renderArrow("right")} useKeyboardArrows stopOnHover>
            {featuredPhotos.map((photo, index) => (
              <Box key={index} sx={{ bgcolor: "#080808", pb: 4 }}>
                <Box component="img" src={photo.src} alt={photo.alt} sx={{ display: "block", width: "100%", height: { xs: 260, sm: 340, md: 400, lg: 440 }, objectFit: "contain" }} />
                <Typography sx={{ py: 1, color: "#ddd", fontSize: 12, letterSpacing: 1 }}>{photo.caption}</Typography>
              </Box>
            ))}
          </Carousel>
        </Box>
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mt: 1 }}>
          <Typography sx={{ color: "#bbb", fontSize: 11, letterSpacing: 1.5 }}>REAL WORK · REAL RESULTS</Typography>
          {!reducedMotion && <Button onClick={() => setPlaying(!playing)} sx={{ color: gold, fontSize: 11 }}>{playing ? "Pause slideshow" : "Play slideshow"}</Button>}
        </Box>
      </Box>
    </Box>
  </Box>
  );
};

export default MainCarousel;
