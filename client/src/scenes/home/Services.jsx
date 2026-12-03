import { Box, Typography, Button } from "@mui/material";
import { Link } from "react-router-dom";
import porschePhoto from "../../assets/prophotos/porsche.webp";
import corvairPhoto from "../../assets/prophotos/Corvair mobile detail.webp";

const bookingUrl = "https://calendly.com/down2the_detail/estimate";
const bookingStyle = {
  backgroundColor: "#e9b45b", color: "#111", fontWeight: 800,
  borderRadius: "4px", minHeight: 54, px: 2.5, py: 1.5,
  fontSize: 14, letterSpacing: ".6px", textAlign: "center",
  boxShadow: "0 3px 0 #111", transition: "transform 180ms, background-color 180ms",
  animation: "autoBookingAttention 1.8s ease-in-out 3",
  "@keyframes autoBookingAttention": {
    "0%, 100%": { boxShadow: "0 3px 0 #111, 0 0 0 0 rgba(233,180,91,0)" },
    "50%": { boxShadow: "0 3px 0 #111, 0 0 0 6px rgba(233,180,91,.35)" },
  },
  "&:hover": { backgroundColor: "#f4c97f", transform: "translateY(-2px)" },
  "&:focus-visible": { outline: "3px solid #111", outlineOffset: 4 },
  "@media (prefers-reduced-motion: reduce)": { animation: "none", transition: "none", "&:hover": { transform: "none" } },
};

const interior = [
  "Thorough vacuuming",
  "Interior surface deep cleaning",
  "Steam cleaning as appropriate",
  "Carpet and floor mat cleaning",
  "Spot stain treatment",
  "Leather, vinyl and plastic conditioning",
  "Interior glass cleaning",
];

const exterior = [
  "Foam and hand wash",
  "Wheel and tire cleaning",
  "Bug and tar removal",
  "Wax or paint sealant",
  "Tire and exterior trim dressing",
  "Compressed air and microfiber drying",
  "Exterior glass cleaning",
];

const vehicleTypes = ["Cars", "SUVs & Trucks", "Oversized Vehicles"];

const InclusionList = ({ title, items }) => (
  <Box sx={{ minWidth: 0 }}>
    <Typography component="h4" sx={{ fontWeight: 700, fontSize: 16, mb: 1.5, pb: 1, borderBottom: "1px solid #ddd" }}>{title}</Typography>
    <Box component="ul" sx={{ listStyle: "none", p: 0, m: 0 }}>
      {items.map(item => (
        <Box component="li" key={item} sx={{ display: "flex", alignItems: "flex-start", gap: 1.2, mb: 1, fontSize: 14, lineHeight: 1.6 }}>
          <Box component="span" aria-hidden="true" sx={{ flexShrink: 0, fontWeight: 800 }}>✓</Box>{item}
        </Box>
      ))}
    </Box>
  </Box>
);

const ServiceCard = ({ title, description, prices, full }) => (
  <Box component="article" sx={{ display: "flex", flexDirection: "column", minWidth: 0, bgcolor: "#fff", border: "1px solid #d9d9d9", borderTop: full ? "4px solid #e9b45b" : "4px solid #111", boxShadow: "0 6px 20px rgba(0,0,0,.06)", p: { xs: 2.5, sm: 3.5 } }}>
    <Typography sx={{ fontSize: 12, letterSpacing: 1.8, fontWeight: 700, color: "#555", mb: 1 }}>{full ? "COMPLETE INTERIOR + EXTERIOR" : "INTERIOR ONLY"}</Typography>
    <Typography component="h3" sx={{ fontSize: { xs: 25, md: 29 }, fontWeight: 700, lineHeight: 1.2, mb: 1.5 }}>{title}</Typography>
    <Typography sx={{ color: "#555", lineHeight: 1.7, mb: 3, minHeight: { lg: "3.4em" } }}>{description}</Typography>
    <Box sx={{ bgcolor: "#f5f5f5", px: { xs: 1.5, sm: 2 }, py: 1, mb: 3 }}>
      <Typography sx={{ fontSize: 11, fontWeight: 700, letterSpacing: 1.5, color: "#555", pt: 1 }}>STARTING PRICES</Typography>
      {vehicleTypes.map((vehicle, i) => (
        <Box key={vehicle} sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 1, py: 1.4, borderBottom: i === 2 ? "none" : "1px solid #ddd" }}>
          <Typography sx={{ fontSize: { xs: 13, sm: 15 }, fontWeight: 600 }}>{vehicle}</Typography>
          <Typography sx={{ fontSize: { xs: 19, sm: 23 }, fontWeight: 800, whiteSpace: "nowrap" }}>${prices[i]}</Typography>
        </Box>
      ))}
    </Box>
    <Box sx={{ display: "grid", gridTemplateColumns: full ? { xs: "1fr", sm: "repeat(2, minmax(0, 1fr))" } : "1fr", gap: { xs: 2.5, md: 3 }, mb: 3 }}>
      <InclusionList title="Interior Services" items={interior} />
      {full && <InclusionList title="Exterior Services" items={exterior} />}
    </Box>
    <Button href={bookingUrl} target="_blank" rel="noopener noreferrer" sx={{ ...bookingStyle, mt: "auto", width: "100%" }}>{full ? "Book Signature Detail" : "Book Interior Detail"} <Box component="span" aria-hidden="true" sx={{ ml: 1.5, fontSize: 21 }}>→</Box></Button>
  </Box>
);

const Services = () => {
  return (
    <Box id="services" sx={{ backgroundColor: "#fff", pb: { xs: 5, md: 8 } }}>
      {/* Motorcycle detailing */}
      <Box
        sx={{
          backgroundColor: "#f5f5f5",
          borderTop: "3px solid #e9b45b",
          color: "#111",
          textAlign: "center",
          py: { xs: 6, md: 8 },
          px: 3,
        }}
      >
        <Typography
          sx={{
            fontSize: "12px",
            fontWeight: 700,
            color: "#555",
            letterSpacing: "3px",
            mb: 2,
          }}
        >
          OUR SPECIALTY
        </Typography>

        <Typography
          component="h2"
          sx={{
            fontSize: { xs: "30px", md: "44px" },
            fontWeight: 700,
            mb: 3,
          }}
        >
          Motorcycle Detailing
        </Typography>

        <Typography
          sx={{
            maxWidth: "650px",
            mx: "auto",
            lineHeight: 1.8,
            mb: 3,
          }}
        >
          Specialized Harley-Davidson detailing with
          meticulous preparation, comprehensive cleaning
          and attention to every detail. Your motorcycle
          deserves more than a wash.
        </Typography>

        <Typography
          sx={{
            fontSize: "15px",
            letterSpacing: "1px",
            mb: 4,
          }}
        >
          SIGNATURE DETAILS STARTING AT $249
        </Typography>

        <Button
          component={Link}
          to="/motorcycle-detailing"
          sx={{
            backgroundColor: "#e9b45b",
            color: "#111",
            border: "2px solid #e9b45b",
            borderRadius: "4px",
            padding: "15px 26px",
            minHeight: 54,
            fontSize: 15,
            fontWeight: 800,
            letterSpacing: "1px",
            maxWidth: "100%",
            boxShadow: "0 4px 0 #111, 0 8px 18px rgba(0,0,0,0.15)",
            animation: "exploreAttention 1.8s ease-in-out 3",
            transition: "transform 180ms ease, background-color 180ms ease",
            "@keyframes exploreAttention": {
              "0%, 100%": { boxShadow: "0 0 0 0 rgba(233,180,91,0)" },
              "50%": { boxShadow: "0 0 0 7px rgba(233,180,91,0.35)" },
            },
            "&:hover": { backgroundColor: "#f4c97f", transform: "translateY(-2px)" },
            "&:focus-visible": { outline: "3px solid #111", outlineOffset: 4 },
            "@media (prefers-reduced-motion: reduce)": {
              animation: "none",
              transition: "none",
              "&:hover": { transform: "none" },
            },
          }}
        >
          Explore Motorcycle Detailing <Box component="span" aria-hidden="true" sx={{ ml: 1.5, fontSize: 22, lineHeight: 1 }}>→</Box>
        </Button>
      </Box>


      <Box id="automotive-detailing" component="section" sx={{ color: "#111", maxWidth: 1240, mx: "auto", px: { xs: 2.5, md: 4 }, pt: { xs: 5, md: 8 }, scrollMarginTop: "90px" }}>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" }, alignItems: "center", gap: { xs: 3, md: 5 }, mb: { xs: 4, md: 5 } }}>
          <Box sx={{ textAlign: { xs: "center", md: "left" } }}>
            <Typography sx={{ fontSize: 12, fontWeight: 700, letterSpacing: 2, color: "#555", mb: 1.5 }}>PROFESSIONAL MOBILE DETAILING</Typography>
            <Typography component="h2" sx={{ fontSize: { xs: 32, md: 44 }, lineHeight: 1.15, fontWeight: 750, mb: 2 }}>Automotive Detailing</Typography>
            <Typography sx={{ color: "#555", fontSize: { xs: 15, md: 17 }, lineHeight: 1.8, maxWidth: 510, mx: { xs: "auto", md: 0 } }}>Comprehensive interior and exterior detailing for cars, SUVs and trucks, delivered directly to your location.</Typography>
          </Box>
          <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 1.5, minWidth: 0 }}>
            {[[porschePhoto, "Detailed black Porsche"], [corvairPhoto, "Classic Chevrolet Corvair during a foam hand wash"]].map(([src, alt]) => (
              <Box key={alt} sx={{ border: "1px solid #111", bgcolor: "#111", p: .75, boxShadow: "0 6px 16px rgba(0,0,0,.12)" }}>
                <Box component="img" src={src} alt={alt} loading="lazy" sx={{ display: "block", width: "100%", aspectRatio: "5 / 4", objectFit: "cover", objectPosition: "center" }} />
              </Box>
            ))}
          </Box>
        </Box>

        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", lg: "minmax(0, 1.8fr) minmax(0, 1fr)" }, gap: 2.5 }}>
          <ServiceCard full title="Signature Automotive Detail" description="A thorough interior and exterior detail designed to refresh and protect your vehicle." prices={["249.99", "324.99", "374.99"]} />
          <ServiceCard title="Interior Deep Clean" description="A comprehensive interior cleaning targeting dirt, stains and accumulated buildup." prices={["199.99", "249.99", "299.99"]} />
        </Box>
        <Typography sx={{ color: "#555", fontSize: 14, textAlign: "center", lineHeight: 1.7, mt: 3, maxWidth: 830, mx: "auto" }}>Starting rates apply to normally maintained vehicles. Final pricing depends on vehicle size and condition and is confirmed before work begins; restoration-level cleaning is quoted separately.</Typography>

        <Box sx={{ mt: { xs: 4, md: 5 }, bgcolor: "#f5f5f5", borderLeft: "3px solid #111", p: { xs: 2.5, md: 3.5 } }}>
          <Typography component="h3" sx={{ fontSize: 25, fontWeight: 700, mb: 1 }}>Pet Hair Removal</Typography>
          <Typography sx={{ color: "#555", lineHeight: 1.7, mb: 2.5 }}>Loose pet hair removed during normal vacuuming is included; embedded hair requiring specialized removal is an additional service.</Typography>
          <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, gap: 2 }}>
            {[["Moderate", "+$50", "Noticeable accumulation requiring additional removal techniques."], ["Extreme", "+$100", "Heavy accumulation throughout the vehicle or deeply embedded hair."]].map(([title, price, desc]) => (
              <Box key={title} sx={{ bgcolor: "#fff", border: "1px solid #ddd", p: 2.5 }}>
                <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 1, mb: 1 }}>
                  <Typography sx={{ fontWeight: 700, fontSize: 17 }}>{title}</Typography>
                  <Typography sx={{ fontWeight: 800, fontSize: 25 }}>{price}</Typography>
                </Box>
                <Typography sx={{ color: "#555", lineHeight: 1.7, fontSize: 14 }}>{desc}</Typography>
              </Box>
            ))}
          </Box>
          <Typography sx={{ mt: 2, fontSize: 14, lineHeight: 1.7, color: "#555" }}>Please disclose pet hair when scheduling. We confirm the add-on before service begins; restoration-level removal requiring significantly more time is quoted separately.</Typography>
        </Box>
        <Box sx={{ mt: { xs: 5, md: 6 }, textAlign: "center" }}>
          <Typography component="h3" sx={{ fontSize: { xs: 26, md: 32 }, fontWeight: 700, mb: 1 }}>Specialty Services</Typography>
          <Typography sx={{ color: "#555", mb: 3 }}>Targeted services quoted according to your vehicle's needs.</Typography>
          <Box sx={{ display: "grid", gridTemplateColumns: { xs: "repeat(2, minmax(0, 1fr))", md: "repeat(4, minmax(0, 1fr))" }, gap: 1.5, mb: 3 }}>
            {["Paint Correction", "Ceramic Coating", "Engine Bay Detailing", "Headlight Restoration"].map(name => (
              <Box key={name} sx={{ p: { xs: 2, md: 3 }, border: "1px solid #ddd", display: "flex", flexDirection: "column", justifyContent: "center", minHeight: 105 }}>
                <Typography sx={{ fontWeight: 700, fontSize: { xs: 14, md: 16 } }}>{name}</Typography>
                <Typography sx={{ fontSize: 13, color: "#555", mt: .75 }}>Custom quote</Typography>
              </Box>
            ))}
          </Box>
          <Button href="sms:+15202514949" sx={{ border: "1px solid #111", color: "#111", px: 3, py: 1.5, borderRadius: 1, fontWeight: 700, "&:hover": { bgcolor: "#111", color: "#fff" } }}>Text Us for a Quote →</Button>
          <Typography sx={{ mt: 2, color: "#555", fontSize: 13 }}>Mobile detailing requires access to water and power; ceramic coating requires a suitable sheltered space for curing.</Typography>
        </Box>
      </Box>
    </Box>
  );
};

export default Services;
