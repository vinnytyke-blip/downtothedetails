import { Box, Button, Typography } from "@mui/material";
import { Link } from "react-router-dom";
import harleyPhoto from "../../assets/herophotos/harley-red-chrome.webp";
import camaroPhoto from "../../assets/prophotos/IMG_0760.jpg";

const services = [
  {
    title: "Motorcycle Detailing",
    label: "OUR SPECIALTY",
    image: harleyPhoto,
    alt: "Finished red Harley-Davidson with polished chrome",
    position: "center 60%",
    description: "Specialized Harley-Davidson care with meticulous preparation, deep cleaning and attention to every detail.",
    price: "$249",
    path: "/motorcycle-detailing",
    button: "Explore Motorcycle Detailing",
  },
  {
    title: "Automotive Detailing",
    label: "CARS · SUVS · TRUCKS",
    image: camaroPhoto,
    alt: "Detailed bright blue Chevrolet Camaro",
    position: "center 67%",
    description: "Comprehensive interior and exterior detailing, tailored to your vehicle and delivered directly to your location.",
    price: "$199.99",
    path: "/automotive-detailing",
    button: "Explore Automotive Detailing",
    id: "automotive-detailing",
  },
];

const ServiceSelection = () => (
  <Box component="section" id="services" sx={{ color: "#111", bgcolor: "#fff", borderTop: "2px solid #e9b45b", py: { xs: 5, md: 7 }, px: { xs: 2.5, md: 6 }, scrollMarginTop: "90px" }}>
    <Box sx={{ maxWidth: 1240, mx: "auto" }}>
      <Box sx={{ textAlign: "center", mb: { xs: 3.5, md: 4.5 } }}>
        <Typography sx={{ fontSize: 12, fontWeight: 700, letterSpacing: 2.5, color: "#555", mb: 1.5 }}>CHOOSE YOUR SERVICE</Typography>
        <Typography component="h2" sx={{ fontSize: { xs: 30, md: 42 }, fontWeight: 750, lineHeight: 1.15, mb: 1.5 }}>What are we detailing?</Typography>
        <Typography sx={{ color: "#555", fontSize: 16, lineHeight: 1.7 }}>Two dedicated services. The same attention to detail.</Typography>
      </Box>
      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "repeat(2, minmax(0, 1fr))" }, gap: { xs: 3, md: 3.5 } }}>
        {services.map((service) => (
          <Box component="article" id={service.id} key={service.path} sx={{ minWidth: 0, display: "flex", flexDirection: "column", border: "1px solid #d9d9d9", borderTop: service.id ? "3px solid #111" : "3px solid #e9b45b", bgcolor: "#fafafa", boxShadow: "0 6px 20px rgba(0,0,0,.08)", scrollMarginTop: "90px" }}>
            <Box component={Link} to={service.path} aria-label={service.button} sx={{ display: "block", m: { xs: 1.5, md: 2 }, mb: 0, border: "1px solid #111", p: "5px", bgcolor: "#111", "&:focus-visible": { outline: "3px solid #9a681c", outlineOffset: 3 } }}>
              <Box component="img" src={service.image} alt={service.alt} loading="lazy" sx={{ display: "block", width: "100%", aspectRatio: "4 / 3", objectFit: "cover", objectPosition: service.position }} />
            </Box>
            <Box sx={{ p: { xs: 2.5, md: 3.5 }, flex: 1, display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
              <Typography sx={{ color: "#555", fontSize: 11, fontWeight: 750, letterSpacing: 2, mb: 1 }}>{service.label}</Typography>
              <Typography component="h3" sx={{ fontSize: { xs: 26, md: 32 }, fontWeight: 750, lineHeight: 1.2, mb: 1.5 }}>{service.title}</Typography>
              <Typography sx={{ fontSize: 16, lineHeight: 1.65, color: "#444", mb: 2.5, flex: 1 }}>{service.description}</Typography>
              <Box sx={{ display: "flex", alignItems: "baseline", gap: 1, mb: 2.5 }}>
                <Typography sx={{ color: "#555", fontSize: 13 }}>{service.id ? "Interior detailing from" : "Starting at"}</Typography>
                <Typography sx={{ fontSize: 26, fontWeight: 800 }}>{service.price}</Typography>
              </Box>
              <Button component={Link} to={service.path} sx={{ width: "100%", minHeight: 54, bgcolor: "#e9b45b", color: "#111", fontWeight: 800, fontSize: 14, letterSpacing: ".5px", px: 2, borderRadius: 1, boxShadow: "0 3px 0 #111", justifyContent: "space-between", transition: "transform .18s, background-color .18s", "&:hover": { bgcolor: "#f4c97f", transform: "translateY(-2px)" }, "&:focus-visible": { outline: "3px solid #111", outlineOffset: 4 }, "@media (prefers-reduced-motion: reduce)": { transition: "none", "&:hover": { transform: "none" } } }}>
                {service.button}<Box component="span" aria-hidden="true" sx={{ ml: 1, fontSize: 23 }}>→</Box>
              </Button>
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  </Box>
);
export default ServiceSelection;
