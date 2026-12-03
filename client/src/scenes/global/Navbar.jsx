
import React, { useState, useEffect } from "react";
import { Box, Button, Typography } from "@mui/material";
import useMediaQuery from "@mui/material/useMediaQuery";
import { Link, useLocation } from "react-router-dom";
import { menu, close } from "../../assets";
import Gallery from "../home/Gallery";

const importAll = (r) =>
  r.keys().reduce((acc, item) => {
    acc[item.replace("./", "")] = r(item);
    return acc;
  }, {});

export const heroTextureImports = importAll(
  require.context(
    "../../assets/logo",
    false,
    /\.(png|PNG|jpe?g|svg)$/
  )
);

const navigation = [
  { title: "HOME", to: "/" },
  {
    title: "MOTORCYCLES",
    to: "/motorcycle-detailing",
  },
  {
    title: "AUTOMOTIVE",
    to: "/automotive-detailing",
  },
  { title: "ABOUT", to: "/#about" },
  { title: "CONTACT", to: "/#contact" },
];

function Navbar() {
  const location = useLocation();
  const desktop = useMediaQuery("(min-width:1000px)");
  const [toggle, setToggle] = useState(false);
  const [showGallery, setShowGallery] = useState(false);

  const logo = heroTextureImports["IMG_5789.PNG"];

  useEffect(() => {
    setToggle(false);

    if (location.hash) {
      const timer = setTimeout(() => {
        const element = document.getElementById(
          location.hash.substring(1)
        );

        if (element) {
          const top =
            element.getBoundingClientRect().top +
            window.scrollY -
            90;

          window.scrollTo({
            top,
            behavior: "smooth",
          });
        }
      }, 150);

      return () => clearTimeout(timer);
    }
  }, [location.pathname, location.hash]);

  const renderLinks = () =>
    navigation.map((link) => {
      if (link.title !== "CONTACT") return link;
      if (location.pathname === "/motorcycle-detailing") return { ...link, to: "/motorcycle-detailing#inquiry" };
      if (location.pathname === "/automotive-detailing") return { ...link, to: "/automotive-detailing#contact" };
      return link;
    }).map((link) => (
      <Typography
        key={link.title}
        component={Link}
        to={link.to}
        aria-current={link.to === location.pathname && !location.hash ? "page" : undefined}
        onClick={() => {
          setToggle(false);

          if (
            link.to === "/" &&
            location.pathname === "/"
          ) {
            window.scrollTo({
              top: 0,
              behavior: "smooth",
            });
          }

          if (
            ["/motorcycle-detailing", "/automotive-detailing"].includes(link.to) &&
            location.pathname === link.to
          ) {
            window.scrollTo({
              top: 0,
              behavior: "smooth",
            });
          }
        }}
        sx={{
          color: "#fff",
          textDecoration: "none",
          fontSize: "12px",
          fontWeight: 500,
          letterSpacing: "1.5px",
          whiteSpace: "nowrap",
          "&:hover": {
            color: "#aaa",
          },
        }}
      >
        {link.title}
      </Typography>
    ));

  const galleryButton = (
    <Button
      onClick={() => {
        setToggle(false);
        setShowGallery(true);
      }}
      sx={{
        color: "#fff",
        border: "1px solid #fff",
        borderRadius: 0,
        px: 2,
        py: 1,
        fontSize: "12px",
        letterSpacing: "1.5px",
        whiteSpace: "nowrap",
        "&:hover": {
          backgroundColor: "#fff",
          color: "#111",
        },
      }}
    >
      VIEW GALLERY
    </Button>
  );

  return (
    <Box
      sx={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        backgroundColor: "#000",
        zIndex: 999,
      }}
    >
      <Box
        sx={{
          width: "100%",
          boxSizing: "border-box",
          px: { xs: 2, md: 4 },
          mx: "auto",
          height: "80px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Existing company logo */}
        <Box
          component={Link}
          to="/"
          onClick={() => {
            setToggle(false);
            window.scrollTo({
              top: 0,
              behavior: "smooth",
            });
          }}
          sx={{ display: "flex", alignItems: "center", flexShrink: 0 }}
        >
          <img
            src={logo}
            alt="Down to the Details LLC"
            style={{
              width: "144px",
              height: "66px",
              objectFit: "contain",
              objectPosition: "left center",
            }}
          />
        </Box>

        {/* Desktop navigation */}
        {desktop ? (
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 3,
            }}
          >
            {renderLinks()}
            {galleryButton}
          </Box>
        ) : (
          <Box
            component="button"
            aria-label={
              toggle ? "Close menu" : "Open menu"
            }
            aria-expanded={toggle}
            onClick={() => setToggle(!toggle)}
            sx={{
              background: "transparent",
              border: "none",
              cursor: "pointer",
              p: 1,
            }}
          >
            <img
              src={toggle ? close : menu}
              alt=""
              width="28"
              height="28"
            />
          </Box>
        )}
      </Box>

      {/* Mobile navigation */}
      {!desktop && toggle && (
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 4,
            backgroundColor: "#000",
            borderTop: "1px solid #333",
            py: 4,
          }}
        >
          {renderLinks()}
          {galleryButton}
        </Box>
      )}

      {/* Existing photo gallery */}
      {showGallery && (
        <Gallery
          onClose={() => setShowGallery(false)}
        />
      )}
    </Box>
  );
}

export default Navbar;
