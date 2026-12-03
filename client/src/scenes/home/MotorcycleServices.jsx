
import React from "react";
import { Box, Typography, Button, Divider } from "@mui/material";

import engineBeforeAfter from "../../assets/herophotos/harley-before-after.webp";

const bookingUrl = "https://calendly.com/down2the_detail/estimate";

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

const bookingButton = {
  backgroundColor: "#111",
  color: "#fff",
  borderRadius: 0,
  padding: "15px 30px",
  fontWeight: 600,
  letterSpacing: "2px",
  "&:hover": {
    backgroundColor: "#333",
  },
};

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
          target="_blank"
          rel="noopener noreferrer"
          sx={bookingButton}
        >
          Book Your Detail
        </Button>
        </Box>
        <Box component="img" src="/IMG_8014.jpeg" alt="Detailed black Harley-Davidson touring motorcycle" sx={{ width: "100%", height: { xs: 340, md: 560 }, objectFit: "cover", objectPosition: "center", display: "block" }} />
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

      {/* Protection Before Perfection */}
      <Box
        sx={{
          ...sectionStyle,
          backgroundColor: "#f5f5f5",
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
          Protection Before Perfection.
        </Typography>

        <Typography
          sx={{
            maxWidth: "750px",
            mx: "auto",
            lineHeight: 1.9,
            fontSize: "16px",
          }}
        >
          Motorcycles require a different approach than
          traditional automotive detailing. From exposed
          electrical components to intricate engine
          cooling fins, every motorcycle requires careful
          preparation and specialized attention.
          We prioritize protecting sensitive components
          before beginning our comprehensive detailing
          process.
        </Typography>
      </Box>

      <Box sx={{ ...sectionStyle, maxWidth: "1200px", mx: "auto" }}>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" }, alignItems: "center", gap: 5 }}>
          <Box component="img" src={engineBeforeAfter} alt="Harley-Davidson engine before and after detailing" loading="lazy" sx={{ width: "100%", display: "block" }} />
          <Box>
            <Typography sx={{ letterSpacing: "3px", fontSize: 12, mb: 2 }}>REAL WORK. REAL RESULTS.</Typography>
            <Typography component="h2" sx={{ fontSize: { xs: 28, md: 40 }, fontWeight: 700, mb: 2 }}>The difference is in the details.</Typography>
            <Typography sx={{ lineHeight: 1.9, mb: 3 }}>From intricate cooling fins to chrome and painted surfaces, our process focuses on the areas that make a motorcycle look its best.</Typography>
            <Button href={bookingUrl} target="_blank" rel="noopener noreferrer" sx={bookingButton}>Book Your Detail</Button>
          </Box>
        </Box>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "repeat(3, 1fr)" }, gap: 3, mt: 5 }}>
          {[
            ["/IMG_8013.jpeg", "Careful preparation"],
            ["/IMG_8017.jpeg", "Thorough foam wash"],
            ["/IMG_8015.jpeg", "Attention to the finish"],
          ].map(([src, label]) => (
            <Box key={src}>
              <Box component="img" src={src} alt={label} loading="lazy" sx={{ width: "100%", height: { xs: 340, md: 360 }, objectFit: "cover", display: "block" }} />
              <Typography sx={{ fontWeight: 600, mt: 2 }}>{label}</Typography>
            </Box>
          ))}
        </Box>
      </Box>

      <Box sx={{ ...sectionStyle, backgroundColor: "#f5f5f5" }}>
        <Box sx={{ maxWidth: "1200px", mx: "auto" }}>
          <Typography component="h2" sx={{ textAlign: "center", fontSize: { xs: 28, md: 40 }, fontWeight: 700, mb: 2 }}>Our Detailing Process</Typography>
          <Typography sx={{ textAlign: "center", color: "#666", mb: 4 }}>From careful preparation to the finishing touches.</Typography>
          <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "repeat(3, minmax(0, 1fr))" }, gap: 3 }}>
            {[
              ["8089", "01 — Preparation"],
              ["8133", "02 — Deep cleaning"],
              ["8180", "03 — Finished result"],
            ].map(([id, label]) => (
              <Box key={id}>
                <Box component="img" src={"/harley-" + id + ".webp"} alt={label + " of motorcycle detail"} loading="lazy" sx={{ width: "100%", aspectRatio: "4 / 5", objectFit: "cover", display: "block" }} />
                <Typography sx={{ fontWeight: 600, mt: 2 }}>{label}</Typography>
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
                target="_blank"
                rel="noopener noreferrer"
                sx={{ ...bookingButton, mt: 3 }}
              >
                Book Now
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
      </Box>

      {/* Multi-bike offer */}
      <Box
        sx={{
          ...sectionStyle,
          backgroundColor: "#111",
          color: "#fff",
          textAlign: "center",
        }}
      >
        <Typography
          sx={{
            fontSize: { xs: "26px", md: "36px" },
            fontWeight: 600,
          }}
        >
          Ride Together. Save Together.
        </Typography>

        <Typography
          sx={{
            fontSize: { xs: "38px", md: "56px" },
            fontWeight: 700,
            my: 2,
          }}
        >
          $25 OFF EACH BIKE
        </Typography>

        <Typography
          sx={{
            maxWidth: "650px",
            mx: "auto",
            lineHeight: 1.8,
          }}
        >
          Schedule two or more motorcycles at the same
          location on the same day and receive $25 off
          each Signature Motorcycle Detail.
        </Typography>

        <Typography
          sx={{ fontSize: "13px", mt: 3, color: "#ccc" }}
        >
          Multi-bike appointments must be coordinated
          directly and are subject to availability.
        </Typography>
      </Box>

      {/* Additional services */}
      <Box
        sx={{
          ...sectionStyle,
          maxWidth: "1000px",
          mx: "auto",
          textAlign: "center",
        }}
      >
        <Typography
          component="h2"
          sx={{ fontSize: "30px", fontWeight: 700, mb: 4 }}
        >
          Specialty Services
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
          {[
            "Paint Correction",
            "Ceramic Coating",
            "Chrome & Metal Restoration",
          ].map((service) => (
            <Box
              key={service}
              sx={{ border: "1px solid #ddd", p: 3 }}
            >
              <Typography sx={{ fontWeight: 600 }}>
                {service}
              </Typography>
              <Typography
                sx={{
                  color: "#666",
                  fontSize: "13px",
                  mt: 2,
                }}
              >
                Custom Quote
              </Typography>
            </Box>
          ))}
        </Box>
      </Box>

      {/* Additional customer benefits */}
      <Box
        sx={{
          ...sectionStyle,
          backgroundColor: "#f5f5f5",
          textAlign: "center",
        }}
      >
        <Typography
          component="h2"
          sx={{ fontSize: "30px", fontWeight: 700, mb: 4 }}
        >
          More Than a Detail
        </Typography>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "repeat(3, 1fr)",
            },
            gap: 4,
            maxWidth: "1000px",
            mx: "auto",
          }}
        >
          {[
            {
              title: "Before & After Photos",
              description:
                "Personal photographs documenting your motorcycle's transformation.",
            },
            {
              title: "Personalized Aftercare",
              description:
                "Professional recommendations to help maintain your motorcycle's appearance.",
            },
            {
              title: "Preferred Rider Scheduling",
              description:
                "Advance booking opportunities for returning customers before major riding events.",
            },
          ].map((benefit) => (
            <Box key={benefit.title}>
              <Typography
                sx={{ fontSize: "18px", fontWeight: 600 }}
              >
                {benefit.title}
              </Typography>
              <Typography
                sx={{ mt: 2, lineHeight: 1.8 }}
              >
                {benefit.description}
              </Typography>
            </Box>
          ))}
        </Box>
      </Box>

      {/* Workmanship promise */}
      <Box
        sx={{
          ...sectionStyle,
          textAlign: "center",
          maxWidth: "850px",
          mx: "auto",
        }}
      >
        <Typography
          component="h2"
          sx={{ fontSize: "30px", fontWeight: 700, mb: 3 }}
        >
          The DTTD Workmanship Promise
        </Typography>

        <Typography
          sx={{ fontSize: "17px", fontWeight: 600, mb: 3 }}
        >
          We don't rush. We don't cut corners.
          We don't compromise our process.
        </Typography>

        <Typography sx={{ lineHeight: 1.9 }}>
          Every Signature Motorcycle Detail concludes
          with a personal walkthrough. If we've overlooked
          an area included in your scheduled service,
          we'll address it before completing your
          appointment at no additional charge.
        </Typography>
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

      <Box sx={{ ...sectionStyle, maxWidth: "1200px", mx: "auto" }}>
        <Typography component="h2" sx={{ textAlign: "center", fontSize: { xs: 28, md: 40 }, fontWeight: 700, mb: 2 }}>Motorcycle Detailing Gallery</Typography>
        <Typography sx={{ textAlign: "center", color: "#666", mb: 4 }}>A closer look at our motorcycle detailing work. Select any photo to view it in full.</Typography>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "repeat(2, minmax(0, 1fr))", sm: "repeat(3, minmax(0, 1fr))", md: "repeat(4, minmax(0, 1fr))" }, gap: { xs: 1.5, md: 2.5 } }}>
          {["8092", "8101", "8104", "8109", "8118", "8119", "8124", "8158", "8174", "8189", "8191"].map((id, index) => (
            <Box component="a" key={id} href={"/harley-" + id + ".webp"} target="_blank" rel="noopener noreferrer" sx={{ display: "block", overflow: "hidden" }}>
              <Box component="img" src={"/harley-" + id + ".webp"} alt={"Motorcycle detailing gallery photo " + (index + 1)} loading="lazy" sx={{ width: "100%", aspectRatio: "4 / 5", objectFit: "cover", display: "block", transition: "transform 0.2s", "&:hover": { transform: "scale(1.03)" } }} />
            </Box>
          ))}
        </Box>
      </Box>

      {/* Final booking section */}
      <Box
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
          target="_blank"
          rel="noopener noreferrer"
          sx={{
            ...bookingButton,
            backgroundColor: "#fff",
            color: "#111",
            "&:hover": {
              backgroundColor: "#ddd",
            },
          }}
        >
          Schedule Your Detail
        </Button>
      </Box>
    </Box>
  );
};

export default MotorcycleServices;
