
import React from "react";
import { Box, Typography, Button, Divider } from "@mui/material";

import engineBeforeAfter from "../../assets/herophotos/harley-before-after.webp";

const bookingUrl = "https://calendly.com/down2the_detail/estimate";

const trackBookingClick = () => {
  if (typeof window.gtag === "function") {
    window.gtag("event", "harley_booking_click");
  }
};

const services = [
  "Pre-service inspection and preparation",
  "Sensitive electrical component protection",
  "Seat and saddlebag removal when appropriate",
  "Engine and cooling fin deep cleaning",
  "Wheel, tire, frame and exhaust cleaning",
  "Two-stage foam and hand wash",
  "Chrome, leather and windshield cleaning",
  "Precision microfiber and compressed air drying",
  "Paint protection",
  "Engine finish enhancement when appropriate",
  "Reassembly and final inspection",
  "Personal customer walkthrough",
];

const pricing = [
  {
    name: "Small Motorcycles",
    models: "Sportster and similar models",
    price: "$249",
  },
  {
    name: "Medium Motorcycles",
    models: "Softail, Dyna and similar models",
    price: "$299",
  },
  {
    name: "Large Motorcycles",
    models: "Street Glide, Road Glide and touring models",
    price: "$349",
  },
];

const sectionStyle = {
  py: { xs: 5, md: 8 },
  px: { xs: 3, md: 6 },
};

const photoFrame = {
  boxSizing: "border-box",
  backgroundColor: "#111",
  border: "1px solid #111",
  p: 1,
  boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
  minWidth: 0,
};

const bookingButton = {
  backgroundColor: "#e9b45b",
  color: "#111",
  border: "2px solid #111",
  borderRadius: "4px",
  padding: "15px 26px",
  minHeight: 54,
  fontSize: 15,
  fontWeight: 800,
  letterSpacing: "1px",
  boxShadow: "0 4px 0 #111, 0 8px 18px rgba(0,0,0,0.15)",
  transition: "transform 180ms ease, background-color 180ms ease, box-shadow 180ms ease",
  "&:hover": {
    backgroundColor: "#f4c97f",
    transform: "translateY(-2px)",
    boxShadow: "0 6px 0 #111, 0 10px 20px rgba(0,0,0,0.18)",
  },
  "&:focus-visible": {
    outline: "3px solid #b47718",
    outlineOffset: 4,
  },
  "@media (prefers-reduced-motion: reduce)": {
    animation: "none",
    transition: "none",
    "&:hover": { transform: "none" },
  },
};

const featuredBookingButton = {
  ...bookingButton,
  animation: "bookingAttention 1.8s ease-in-out 3",
  "@keyframes bookingAttention": {
    "0%, 100%": { boxShadow: "0 4px 0 #111, 0 0 0 0 rgba(233,180,91,0)" },
    "50%": { boxShadow: "0 4px 0 #111, 0 0 0 7px rgba(233,180,91,0.35)" },
  },
  "@media (prefers-reduced-motion: reduce)": {
    animation: "none",
    transition: "none",
    "&:hover": { transform: "none" },
  },
};

const BookingArrow = () => (
  <Box component="span" aria-hidden="true" sx={{ ml: 1.5, fontSize: 22, lineHeight: 1 }}>→</Box>
);

const MotorcycleServices = () => {
  return (
    <Box
      id="motorcycle-detailing"
      sx={{
        backgroundColor: "#fff",
        color: "#111",
        fontFamily: "Montserrat, sans-serif",
      }}
    >
      {/* Introduction */}
      <Box
        sx={{
          ...sectionStyle,
          textAlign: { xs: "center", md: "left" },
          maxWidth: "1320px",
          margin: "auto",
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
          alignItems: "center",
          gap: { xs: 4, md: 7 },
        }}
      >
        <Box>
        <Typography
          sx={{
            fontSize: "12px",
            letterSpacing: "3px",
            mb: 3,
          }}
        >
          PHOENIX · SCOTTSDALE · TEMPE
        </Typography>

        <Typography
          component="h1"
          sx={{
            fontSize: { xs: "34px", md: "54px" },
            fontWeight: 700,
            lineHeight: 1.15,
            mb: 3,
          }}
        >
          Your Harley Deserves More Than a Wash.
        </Typography>

        <Typography
          sx={{
            fontSize: { xs: "16px", md: "19px" },
            lineHeight: 1.8,
            maxWidth: "700px",
            mx: "auto",
            mb: 4,
          }}
        >
          Premium mobile motorcycle detailing specializing
          in Harley-Davidson. Meticulous preparation,
          exceptional attention to detail and professional
          results at your location.
        </Typography>

        <Button
          href={bookingUrl}
onClick={trackBookingClick}
target="_blank"
rel="noopener noreferrer"
          sx={featuredBookingButton}
        >
          Book Your Detail <BookingArrow />
        </Button>
        </Box>
        <Box sx={photoFrame}><Box component="img" src="/IMG_8014.jpeg" alt="Detailed black Harley-Davidson touring motorcycle" sx={{ width: "100%", height: { xs: 340, md: 560 }, objectFit: "cover", objectPosition: "center", display: "block" }} /></Box>
      </Box>

      {/* Trust indicators */}
      <Box
        sx={{
          backgroundColor: "#111",
          color: "#fff",
          py: 5,
          px: 2,
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(3, 1fr)",
          },
          gap: 4,
          textAlign: "center",
        }}
      >
        {[
          ["200+", "Harley-Davidson Details"],
          ["84", "Five-Star Reviews"],
          ["100%", "Owner-Operated"],
        ].map(([number, label]) => (
          <Box key={label}>
            <Typography
              sx={{ fontSize: "36px", fontWeight: 700 }}
            >
              {number}
            </Typography>
            <Typography sx={{ fontSize: "14px" }}>
              {label}
            </Typography>
          </Box>
        ))}
      </Box>

      {/* Motorcycle-specific care */}
      <Box sx={{ ...sectionStyle, backgroundColor: "#f5f5f5" }}>
        <Box sx={{ maxWidth: "1200px", mx: "auto" }}>
          <Typography sx={{ textAlign: "center", fontSize: 12, letterSpacing: 3, fontWeight: 600, color: "#555", mb: 1 }}>BUILT AROUND YOUR MOTORCYCLE</Typography>
          <Typography component="h2" sx={{ textAlign: "center", fontSize: { xs: 28, md: 40 }, lineHeight: 1.2, fontWeight: 700, mb: 2 }}>Specialized Care for Every Ride.</Typography>
          <Typography sx={{ textAlign: "center", maxWidth: 650, mx: "auto", color: "#555", lineHeight: 1.7, mb: 4 }}>Motorcycles deserve more than a standard wash. Our approach is designed around their exposed components and intricate finishes.</Typography>
          <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "repeat(3, minmax(0, 1fr))" }, gap: 2 }}>
            {[
              ["01", "Protect sensitive components", "Electrical connections and air intakes are carefully protected before washing."],
              ["02", "Clean with precision", "Engine cooling fins, wheels and tight spaces receive specialized attention."],
              ["03", "Preserve the finish", "Paint, chrome and engine surfaces receive care suited to their materials."],
            ].map(([number, title, description]) => (
              <Box key={number} sx={{ backgroundColor: "#fff", borderTop: "3px solid #111", p: { xs: 2.5, md: 3 } }}>
                <Typography sx={{ color: "#777", fontSize: 13, fontWeight: 700, letterSpacing: 2, mb: 1 }}>{number}</Typography>
                <Typography sx={{ fontSize: 18, fontWeight: 700, mb: 1 }}>{title}</Typography>
                <Typography sx={{ color: "#555", fontSize: 14, lineHeight: 1.7 }}>{description}</Typography>
              </Box>
            ))}
          </Box>
        </Box>
      </Box>

      <Box sx={{ ...sectionStyle, maxWidth: "1200px", mx: "auto" }}>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" }, alignItems: "center", gap: 5 }}>
          <Box component="figure" sx={{ ...photoFrame, m: 0 }}>
            <Box component="img" src={engineBeforeAfter} alt="Harley-Davidson engine before and after detailing" loading="lazy" sx={{ width: "100%", display: "block" }} />
            <Box component="figcaption" sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", textAlign: "center", color: "#fff", pt: 1 }}>
              <Typography sx={{ fontSize: 12, letterSpacing: 2, fontWeight: 600 }}>BEFORE</Typography>
              <Typography sx={{ fontSize: 12, letterSpacing: 2, fontWeight: 600 }}>AFTER</Typography>
            </Box>
          </Box>
          <Box>
            <Typography sx={{ letterSpacing: "3px", fontSize: 12, mb: 2 }}>REAL WORK. REAL RESULTS.</Typography>
            <Typography component="h2" sx={{ fontSize: { xs: 28, md: 40 }, fontWeight: 700, mb: 2 }}>The difference is in the details.</Typography>
            <Typography sx={{ lineHeight: 1.9, mb: 3 }}>From intricate cooling fins to chrome and painted surfaces, our process focuses on the areas that make a motorcycle look its best.</Typography>
           <Button href={bookingUrl} onClick={trackBookingClick} target="_blank" rel="noopener noreferrer" sx={bookingButton}>Book Your Detail <BookingArrow /></Button>
          </Box>
        </Box>
      </Box>

      <Box sx={{ ...sectionStyle, backgroundColor: "#f5f5f5" }}>
        <Box sx={{ maxWidth: "1200px", mx: "auto" }}>
          <Typography component="h2" sx={{ textAlign: "center", fontSize: { xs: 28, md: 40 }, fontWeight: 700, mb: 2 }}>Our Detailing Process</Typography>
          <Typography sx={{ textAlign: "center", color: "#666", mb: 4 }}>From careful preparation to the finishing touches.</Typography>
          <Box sx={{ display: "grid", gridTemplateColumns: { xs: "repeat(2, minmax(0, 1fr))", md: "repeat(4, minmax(0, 1fr))" }, gap: { xs: 2, md: 3 } }}>
            {[
              ["8092", "01 — Preparation", "Sensitive components carefully protected."],
              ["8119", "02 — Deep cleaning", "Thorough foam wash and deep cleaning."],
              ["8180", "03 — Engine finish", "S100 Engine Brightener restores a rich black appearance when appropriate."],
              ["8191", "04 — Finished result", "Clean, protected and ready to ride."],
            ].map(([id, label, description]) => (
              <Box key={id}>
                <Box sx={photoFrame}><Box component="img" src={"/harley-" + id + ".webp"} alt={label + " of motorcycle detail"} loading="lazy" sx={{ width: "100%", aspectRatio: "4 / 5", objectFit: "cover", display: "block" }} /></Box>
                <Typography sx={{ fontWeight: 600, mt: 2 }}>{label}</Typography>
                <Typography sx={{ color: "#666", fontSize: 13, lineHeight: 1.6, mt: 0.75 }}>{description}</Typography>
              </Box>
            ))}
          </Box>
        </Box>
      </Box>

      {/* Signature Detail */}
      <Box
        sx={{
          ...sectionStyle,
          maxWidth: "1100px",
          mx: "auto",
        }}
      >
        <Typography
          component="h2"
          sx={{
            textAlign: "center",
            fontSize: { xs: "28px", md: "40px" },
            fontWeight: 700,
            mb: 2,
          }}
        >
          The Signature Motorcycle Detail
        </Typography>

        <Typography
          sx={{
            textAlign: "center",
            color: "#666",
            mb: 5,
          }}
        >
          One comprehensive service. No shortcuts.
        </Typography>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "1fr 1fr",
            },
            gap: 2,
          }}
        >
          {services.map((service) => (
            <Box
              key={service}
              sx={{
                display: "flex",
                alignItems: "flex-start",
                gap: 2,
                py: 1,
              }}
            >
              <Typography sx={{ fontWeight: 700 }}>
                ✓
              </Typography>
              <Typography sx={{ fontSize: "15px" }}>
                {service}
              </Typography>
            </Box>
          ))}
        </Box>

        <Divider sx={{ my: 6 }} />

        {/* Pricing */}
        <Typography
          component="h2"
          sx={{
            textAlign: "center",
            fontSize: "30px",
            fontWeight: 700,
            mb: 2,
          }}
        >
          Signature Detail Pricing
        </Typography>

        <Typography
          sx={{
            textAlign: "center",
            color: "#666",
            mb: 4,
          }}
        >
          Same standard of care. Priced by motorcycle
          size and complexity.
        </Typography>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "repeat(3, 1fr)",
            },
            gap: 3,
          }}
        >
          {pricing.map((bike) => (
            <Box
              key={bike.name}
              sx={{
                border: "1px solid #ddd",
                p: 4,
                textAlign: "center",
              }}
            >
              <Typography
                sx={{ fontSize: "18px", fontWeight: 600 }}
              >
                {bike.name}
              </Typography>

              <Typography
                sx={{
                  color: "#666",
                  fontSize: "13px",
                  mt: 1,
                  minHeight: "40px",
                }}
              >
                {bike.models}
              </Typography>

              <Typography
                sx={{ fontSize: "12px", mt: 3 }}
              >
                STARTING AT
              </Typography>

              <Typography
                sx={{ fontSize: "44px", fontWeight: 700 }}
              >
                {bike.price}
              </Typography>

              <Button
                href={bookingUrl}
onClick={trackBookingClick}
target="_blank"
rel="noopener noreferrer"
                sx={{ ...bookingButton, mt: 3 }}
              >
                Book Now <BookingArrow />
              </Button>
            </Box>
          ))}
        </Box>

        <Typography
          sx={{
            textAlign: "center",
            mt: 4,
            fontWeight: 600,
          }}
        >
          Trikes and custom motorcycles: Contact for pricing.
        </Typography>

        <Typography
          sx={{
            textAlign: "center",
            color: "#666",
            fontSize: "14px",
            lineHeight: 1.8,
            maxWidth: "750px",
            mx: "auto",
            mt: 3,
          }}
        >
          Most Signature Details take approximately
          3–6 hours. Duration and final pricing depend
          on motorcycle size, condition and complexity.
          Any additional charges will be discussed
          before work begins.
        </Typography>
        <Divider sx={{ my: { xs: 4, md: 5 } }} />
        <Typography component="h3" sx={{ fontSize: { xs: 23, md: 28 }, fontWeight: 700, textAlign: "center", mb: 1 }}>
          Specialty Services
        </Typography>
        <Typography sx={{ textAlign: "center", color: "#666", mb: 3 }}>
          Additional treatments, individually quoted for your motorcycle.
        </Typography>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "repeat(3, minmax(0, 1fr))" }, gap: 2 }}>
          {[
            ["Paint Correction", "Improve gloss and reduce visible swirls."],
            ["Ceramic Coating", "Long-lasting surface protection."],
            ["Chrome & Metal Restoration", "Enhance the shine of metal finishes."],
          ].map(([name, description]) => (
            <Box key={name} sx={{ backgroundColor: "#f5f5f5", borderTop: "2px solid #111", p: 3 }}>
              <Typography sx={{ fontWeight: 700 }}>{name}</Typography>
              <Typography sx={{ color: "#555", fontSize: 14, mt: 1, lineHeight: 1.6 }}>{description}</Typography>
              <Typography sx={{ fontSize: 12, fontWeight: 600, mt: 2, letterSpacing: 1 }}>CUSTOM QUOTE</Typography>
            </Box>
          ))}
        </Box>
      </Box>

      {/* Multi-bike offer */}
      <Box sx={{ px: { xs: 3, md: 6 }, pb: { xs: 5, md: 8 }, maxWidth: "1100px", mx: "auto" }}>
        <Box sx={{ backgroundColor: "#111", color: "#fff", p: { xs: 3, md: 4 }, display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 1.25fr" }, alignItems: "center", gap: { xs: 2, md: 5 } }}>
          <Box>
            <Typography sx={{ fontSize: 12, letterSpacing: 2, color: "#ccc", mb: 1 }}>RIDE TOGETHER. SAVE TOGETHER.</Typography>
            <Typography component="h2" sx={{ fontWeight: 700, fontSize: { xs: 30, md: 40 }, lineHeight: 1.15 }}>$25 OFF EACH BIKE</Typography>
          </Box>
          <Box>
            <Typography sx={{ lineHeight: 1.7 }}>Book two or more Signature Motorcycle Details at the same location on the same day.</Typography>
            <Typography sx={{ color: "#ccc", fontSize: 13, mt: 1 }}>Coordinate directly with us. Subject to availability.</Typography>
          </Box>
        </Box>
      </Box>

      {/* Customer benefits and workmanship promise */}
      <Box sx={{ ...sectionStyle, backgroundColor: "#f5f5f5" }}>
        <Box sx={{ maxWidth: "1100px", mx: "auto" }}>
          <Typography component="h2" sx={{ fontSize: { xs: 26, md: 34 }, fontWeight: 700, textAlign: "center", mb: 4 }}>More Than a Detail</Typography>
          <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "repeat(3, minmax(0, 1fr))" }, gap: 2 }}>
            {[
              ["Personalized Final Walkthrough", "Review the finished motorcycle together before we leave."],
              ["Personalized Aftercare", "Expert advice to maintain your finish."],
              ["Preferred Rider Scheduling", "Returning customers get advance booking opportunities before major riding events."],
            ].map(([name, description]) => (
              <Box key={name} sx={{ backgroundColor: "#fff", p: 3, border: "1px solid #e3e3e3" }}>
                <Typography sx={{ fontSize: 22, fontWeight: 700, mb: 1 }} aria-hidden="true">✓</Typography>
                <Typography sx={{ fontWeight: 700, fontSize: 17 }}>{name}</Typography>
                <Typography sx={{ color: "#555", lineHeight: 1.7, fontSize: 14, mt: 1 }}>{description}</Typography>
              </Box>
            ))}
          </Box>
          <Box sx={{ mt: 3, p: { xs: 3, md: 4 }, borderLeft: "4px solid #111", backgroundColor: "#fff" }}>
            <Typography component="h3" sx={{ fontSize: { xs: 21, md: 25 }, fontWeight: 700, mb: 1 }}>The DTTD Workmanship Promise</Typography>
            <Typography sx={{ fontWeight: 600, mb: 1 }}>No rushing. No shortcuts.</Typography>
            <Typography sx={{ color: "#555", lineHeight: 1.8 }}>Every Signature Detail ends with a personal walkthrough. If we overlooked an area included in your service, we'll address it before completing your appointment at no additional charge.</Typography>
          </Box>
        </Box>
      </Box>

      {/* Frequently asked questions */}
      <Box
        sx={{
          ...sectionStyle,
          backgroundColor: "#f5f5f5",
        }}
      >
        <Typography
          component="h2"
          sx={{
            fontSize: "30px",
            fontWeight: 700,
            textAlign: "center",
            mb: 4,
          }}
        >
          Frequently Asked Questions
        </Typography>

        <Box sx={{ maxWidth: "800px", mx: "auto" }}>
          {[
            {
              q: "Do you come to my location?",
              a: "Yes. We provide mobile detailing throughout Phoenix, Scottsdale and Tempe.",
            },
            {
              q: "What do I need to provide?",
              a: "A suitable workspace and access to water and electricity within approximately 50 feet of the motorcycle.",
            },
            {
              q: "How long does a detail take?",
              a: "Most appointments take approximately 3–6 hours, depending on condition, size and complexity. Additional time may be required.",
            },
            {
              q: "Is paint correction included?",
              a: "Machine polishing, scratch removal, extensive restoration and ceramic coatings are quoted separately.",
            },
            {
              q: "Do you detail other motorcycle brands?",
              a: "Yes. While we specialize in Harley-Davidson, other motorcycle brands are welcome.",
            },
          ].map((faq) => (
            <Box
              component="details"
              key={faq.q}
              sx={{
                borderBottom: "1px solid #ccc",
                py: 3,
              }}
            >
              <Box
                component="summary"
                sx={{
                  fontWeight: 600,
                  cursor: "pointer",
                  fontSize: "16px",
                }}
              >
                {faq.q}
              </Box>
              <Typography
                sx={{ mt: 2, lineHeight: 1.8 }}
              >
                {faq.a}
              </Typography>
            </Box>
          ))}
        </Box>
      </Box>

      {/* Final booking section */}
      <Box id="inquiry"
        sx={{
          ...sectionStyle,
          backgroundColor: "#111",
          color: "#fff",
          textAlign: "center",
        }}
      >
        <Typography
          component="h2"
          sx={{
            fontSize: { xs: "28px", md: "40px" },
            fontWeight: 700,
            mb: 3,
          }}
        >
          Ready for Your Next Ride?
        </Typography>

        <Typography
          sx={{
            maxWidth: "650px",
            mx: "auto",
            mb: 4,
            lineHeight: 1.8,
          }}
        >
          Every motorcycle is personally detailed by the
          owner. We intentionally limit our daily
          appointments to maintain our standard of care.
          Reserve your appointment ahead of your next
          ride, rally or motorcycle show.
        </Typography>

        <Button
          href={bookingUrl}
onClick={trackBookingClick}
target="_blank"
rel="noopener noreferrer"
          sx={{ ...featuredBookingButton, borderColor: "#e9b45b" }}
        >
          Schedule Your Detail <BookingArrow />
        </Button>
        <Typography sx={{ mt: 4, mb: 2, color: "#ddd", fontSize: 15 }}>Questions about your motorcycle or a custom quote? Contact us directly.</Typography>
        <Box sx={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 2 }}>
          {[
            ["Call Us", "tel:+15202514949"],
            ["Text Us", "sms:+15202514949"],
          ].map(([label, href]) => (
            <Button key={label} href={href} variant="outlined" sx={{ color: "#fff", borderColor: "#aaa", borderRadius: 1, px: 3, py: 1.5, minWidth: 140, fontWeight: 700, "&:hover": { borderColor: "#fff", backgroundColor: "#292929" } }}>{label}</Button>
          ))}
        </Box>
        <Typography sx={{ color: "#ccc", fontSize: 14, mt: 2 }}>520-251-4949</Typography>
      </Box>
    </Box>
  );
};

export default MotorcycleServices;
