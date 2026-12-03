import { Box, Button, Typography } from "@mui/material";

const primary = {
  bgcolor: "#e9b45b", color: "#111", minHeight: 56, px: 4, borderRadius: 1,
  fontWeight: 800, letterSpacing: 1, transition: "transform .2s, background-color .2s",
  animation: "contactAttention 1.8s ease-in-out 3",
  "@keyframes contactAttention": {
    "0%, 100%": { boxShadow: "0 0 0 0 rgba(233,180,91,0)" },
    "50%": { boxShadow: "0 0 0 6px rgba(233,180,91,.3)" },
  },
  "&:hover": { bgcolor: "#f4c97f", transform: "translateY(-2px)" },
  "&:focus-visible": { outline: "3px solid #fff", outlineOffset: 4 },
  "@media (prefers-reduced-motion: reduce)": { animation: "none", transition: "none", "&:hover": { transform: "none" } },
};
const secondary = {
  color: "#fff", border: "1px solid #999", borderRadius: 1, minHeight: 48, px: 3,
  fontWeight: 700, "&:hover": { bgcolor: "#303030", borderColor: "#fff" },
  "&:focus-visible": { outline: "3px solid #fff", outlineOffset: 4 },
};

export const Contact = () => (
  <Box id="contact" component="section" sx={{ bgcolor: "#111", color: "#fff", borderTop: "2px solid #e9b45b", px: 2.5, py: { xs: 6, md: 8 }, textAlign: "center", scrollMarginTop: "80px" }}>
    <Box sx={{ maxWidth: 780, mx: "auto" }}>
      <Typography sx={{ fontSize: 12, letterSpacing: 2.5, fontWeight: 700, color: "#ccc", mb: 1.5 }}>LET'S GET TO WORK</Typography>
      <Typography component="h2" sx={{ fontSize: { xs: 30, md: 42 }, fontWeight: 750, lineHeight: 1.2, mb: 2 }}>Ready for your next detail?</Typography>
      <Typography sx={{ fontSize: 16, color: "#ddd", lineHeight: 1.8, maxWidth: 590, mx: "auto", mb: 3 }}>Book your mobile detail online, or reach out directly if you have questions about your vehicle or need a custom quote.</Typography>
      <Button href="https://calendly.com/down2the_detail/estimate" target="_blank" rel="noopener noreferrer" sx={primary}>Book Your Detail →</Button>
      <Box sx={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 1.5, mt: 3 }}>
        <Button href="tel:+15202514949" sx={secondary}>Call Us</Button>
        <Button href="sms:+15202514949" sx={secondary}>Text Us</Button>
      </Box>
      <Typography sx={{ color: "#ddd", fontSize: 14, mt: 1.5 }}>520-251-4949</Typography>
      <Typography sx={{ borderTop: "1px solid #444", mt: 3.5, pt: 2.5, color: "#bbb", fontSize: 13, lineHeight: 1.7 }}>Mobile appointments require access to water and electricity within 50 feet of the vehicle.</Typography>
    </Box>
  </Box>
);
