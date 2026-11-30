
import {
  Box,
  Typography,
  Button,
  ButtonGroup,
} from "@mui/material";
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  interiorServices,
  exteriorServices,
  interiorServicesTwo,
  exteriorServicesTwo,
  checked,
  greenCheck,
} from "../../assets";

const Services = () => {
  const [selectedButton, setSelectedButton] =
    useState("Gold");

  const buttons = ["Gold", "Silver", "Bronze"];

  return (
    <Box
      id="services"
      sx={{
        backgroundColor: "#fff",
        py: { xs: 5, md: 8 },
      }}
    >
      {/* Service introduction */}
      <Box sx={{ textAlign: "center", px: 3, mb: 5 }}>
        <Typography
          component="h2"
          sx={{
            fontSize: { xs: "30px", md: "42px" },
            fontWeight: 700,
            letterSpacing: "2px",
          }}
        >
          OUR SERVICES
        </Typography>

        <Typography
          sx={{
            color: "#666",
            mt: 2,
            lineHeight: 1.8,
          }}
        >
          Professional mobile detailing at your location.
        </Typography>
      </Box>

      {/* Motorcycle detailing */}
      <Box
        sx={{
          backgroundColor: "#111",
          color: "#fff",
          textAlign: "center",
          py: { xs: 6, md: 8 },
          px: 3,
        }}
      >
        <Typography
          sx={{
            fontSize: "12px",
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
            backgroundColor: "#fff",
            color: "#111",
            borderRadius: 0,
            px: 4,
            py: 2,
            fontWeight: 700,
            letterSpacing: "1px",
            "&:hover": {
              backgroundColor: "#ddd",
            },
          }}
        >
          Explore Motorcycle Detailing
        </Button>
      </Box>

      {/* Existing automotive services */}
      <Box
        id="automotive-detailing"
        sx={{
          maxWidth: "1200px",
          mx: "auto",
          px: { xs: 2, md: 4 },
          pt: 7,
        }}
      >
        <Typography
          component="h2"
          sx={{
            textAlign: "center",
            fontSize: { xs: "28px", md: "38px" },
            fontWeight: 700,
            mb: 2,
          }}
        >
          Automotive Detailing
        </Typography>

        <Typography
          sx={{
            textAlign: "center",
            color: "#666",
            mb: 4,
          }}
        >
          Professional detailing for cars, SUVs and trucks.
        </Typography>

        <Box
          display="flex"
          justifyContent="center"
          mb={3}
        >
          <ButtonGroup variant="text">
            {buttons.map((label) => (
              <Button
                key={label}
                onClick={() => setSelectedButton(label)}
                sx={{
                  color: "#111",
                  fontWeight:
                    selectedButton === label ? 700 : 400,
                  fontSize:
                    selectedButton === label
                      ? "20px"
                      : "16px",
                }}
              >
                {label}
              </Button>
            ))}
          </ButtonGroup>
        </Box>

        <Box
          sx={{
            border: "1px solid #ccc",
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "1fr 1fr",
            },
            gap: 4,
            p: { xs: 3, md: 5 },
          }}
        >
          {[
            {
              title: "INTERIOR",
              allServices: interiorServicesTwo,
              categories: interiorServices,
            },
            {
              title: "EXTERIOR",
              allServices: exteriorServicesTwo,
              categories: exteriorServices,
            },
          ].map((section) => (
            <Box key={section.title}>
              <Typography
                sx={{
                  fontWeight: 600,
                  letterSpacing: "2px",
                  borderBottom: "1px solid #ccc",
                  pb: 2,
                  mb: 3,
                }}
              >
                {section.title}
              </Typography>

              {section.allServices.map((service, index) => {
                const categoryServices =
                  section.categories[
                    selectedButton.toLowerCase()
                  ];

                const isHighlighted =
                  categoryServices.some(
                    (item) => item.name === service.name
                  );

                return (
                  <Box
                    key={index}
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 1,
                      mb: 2,
                      fontWeight: isHighlighted ? 600 : 400,
                      fontSize: "15px",
                    }}
                  >
                    <img
                      src={
                        isHighlighted ? greenCheck : checked
                      }
                      alt={
                        isHighlighted
                          ? "Included"
                          : "Not included"
                      }
                      style={{
                        width: "16px",
                        height: "16px",
                        flexShrink: 0,
                      }}
                    />

                    <span>{service.name}</span>
                  </Box>
                );
              })}
            </Box>
          ))}
        </Box>

        <Typography
          sx={{
            textAlign: "center",
            fontStyle: "italic",
            fontSize: "13px",
            color: "#666",
            mt: 3,
          }}
        >
          Excessive pet hair may result in a $50 upcharge.
        </Typography>

        <Box sx={{ textAlign: "center", mt: 4 }}>
          <Button
            href="https://calendly.com/down2the_detail/estimate"
            target="_blank"
            rel="noopener noreferrer"
            sx={{
              backgroundColor: "#111",
              color: "#fff",
              borderRadius: 0,
              px: 4,
              py: 2,
              fontWeight: 700,
              letterSpacing: "1px",
              "&:hover": {
                backgroundColor: "#333",
              },
            }}
          >
            Schedule Automotive Detail
          </Button>
        </Box>
      </Box>
    </Box>
  );
};

export default Services;
