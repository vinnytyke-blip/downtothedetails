import { Box, Typography } from "@mui/material";
import PhoneIcon from "@mui/icons-material/Phone";
import EmailIcon from "@mui/icons-material/Email";
import LocationOnIcon from "@mui/icons-material/LocationOn";

const linkStyle = { display: "flex", alignItems: "center", gap: 1, color: "#ddd", textDecoration: "none", fontSize: 14, overflowWrap: "anywhere", "&:hover": { color: "#fff", textDecoration: "underline" } };

const Footer = () => (
  <Box id="footer" component="footer" sx={{ bgcolor: "#242424", color: "#fff", px: { xs: 2.5, md: 6 }, py: 4 }}>
    <Box sx={{ maxWidth: 1240, mx: "auto", display: "grid", gridTemplateColumns: { xs: "1fr", sm: "repeat(3, minmax(0, 1fr))" }, gap: 3, alignItems: "start" }}>
      <Box>
        <Typography sx={{ fontSize: 20, fontWeight: 750 }}>Down to the Details LLC</Typography>
        <Typography sx={{ fontSize: 14, color: "#bbb", mt: 1 }}>Professional mobile detailing</Typography>
      </Box>
      <Box sx={{ display: "grid", gap: 1 }}>
        <Typography sx={{ fontWeight: 700, mb: .5 }}>Get in touch</Typography>
        <Typography component="a" href="tel:+15202514949" sx={linkStyle}><PhoneIcon fontSize="small" /> (520) 251-4949</Typography>
        <Typography component="a" href="mailto:down2detail602@gmail.com" sx={linkStyle}><EmailIcon fontSize="small" /> down2detail602@gmail.com</Typography>
      </Box>
      <Box>
        <Typography sx={{ fontWeight: 700, mb: 1.5 }}>Service area</Typography>
        <Typography sx={{ display: "flex", alignItems: "center", gap: 1, color: "#ddd", fontSize: 14 }}><LocationOnIcon fontSize="small" /> Based in Tempe, AZ</Typography>
        <Typography sx={{ fontSize: 14, color: "#bbb", mt: .75, pl: 3.5 }}>Mobile detailing across the Valley</Typography>
      </Box>
    </Box>
  </Box>
);

export default Footer;
