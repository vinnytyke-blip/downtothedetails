import { Box, Typography } from "@mui/material";
import { FramedPhotoCarousel } from "./MainCarousel";

const photos = [
  { src: require("../../assets/prophotos/IMG_0760.jpg"), alt: "Bright blue Chevrolet Camaro after detailing", caption: "Chevrolet Camaro", position: "center 67%" },
  { src: require("../../assets/prophotos/mobile detail phoenix.webp"), alt: "Red sports car with a glossy detailed finish", caption: "Sports car detailing", position: "center 62%" },
  { src: require("../../assets/prophotos/mobile detailing.webp"), alt: "White Porsche SUV after mobile detailing", caption: "SUV detailing", position: "center 60%" },
  { src: require("../../assets/prophotos/full detail on nsx.webp"), alt: "White Acura NSX during a foam wash", caption: "Careful exterior cleaning", position: "center 65%" },
];

const About = () => (
  <Box id="about" component="section" sx={{ bgcolor: "#f3f3f3", color: "#111", borderTop: "1px solid #ddd", scrollMarginTop: "80px" }}>
    <Box sx={{ maxWidth: 1600, mx: "auto", px: { xs: "20px", md: "48px", lg: "64px" }, py: { xs: 6, md: 8 }, boxSizing: "border-box", display: "grid", gridTemplateColumns: { xs: "1fr", md: "minmax(0, 1.2fr) minmax(0, 0.8fr)" }, alignItems: "center", gap: { xs: 4, md: 6 } }}>
      <FramedPhotoCarousel photos={photos} dark={false} />
      <Box sx={{ minWidth: 0 }}>
        <Typography sx={{ fontSize: 12, fontWeight: 700, letterSpacing: 2.5, color: "#444", mb: 2 }}>ABOUT DOWN TO THE DETAILS LLC</Typography>
        <Typography component="h2" sx={{ fontSize: { xs: 30, sm: 38, md: 42 }, fontWeight: 750, lineHeight: 1.15, mb: 2.5 }}>
          Quality over shortcuts.
        </Typography>
        <Typography sx={{ fontSize: 16, color: "#333", lineHeight: 1.8, mb: 2 }}>
          We're an owner-operated mobile detailing business based in Tempe, Arizona, serving the surrounding Valley. From daily drivers to specialty vehicles and motorcycles, we bring professional detailing directly to your home or business.
        </Typography>
        <Typography sx={{ fontSize: 12, letterSpacing: 2, fontWeight: 750, color: "#333", mt: 3, mb: 1 }}>OUR MISSION</Typography>
        <Typography sx={{ fontSize: 16, color: "#333", lineHeight: 1.8 }}>
          Take the time to do the job right, treat every vehicle with care, and be honest about the work it needs. No shortcuts, just results you can be proud of.
        </Typography>
        <Box sx={{ mt: 3, pt: 2.5, borderTop: "1px solid #ccc", display: "grid", gridTemplateColumns: { xs: "1fr", sm: "repeat(3, minmax(0, 1fr))" }, gap: 2 }}>
          {["Owner-operated", "Fully mobile", "Quality-focused"].map(label => (
            <Typography key={label} sx={{ fontSize: 14, fontWeight: 700, display: "flex", gap: 1, alignItems: "center" }}><Box component="span" aria-hidden="true" sx={{ color: "#555" }}>✓</Box>{label}</Typography>
          ))}
        </Box>
      </Box>
    </Box>
  </Box>
);

export default About;
