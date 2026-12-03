import { Box, Button, Typography } from "@mui/material";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import { testimonials } from "../../assets";

const googleReviews = "https://share.google/2cdtOQVfdYZLNWH0y";
const titles = ["Porsche Cayenne", "Jeep", "Volkswagen Jetta"];
// Display excerpts from existing customer quotes; full original text remains in assets.
const excerpts = [
  "Came in with my PORSCHE Cayenne that I was ready to sell. He did a great job especially for the pricing. Returned it looking better than ever! Would highly recommend and will be coming back with my daily as well. …",
  testimonials[1].text,
  "I took in my long overdue Jetta for a detail and man was I impressed. I got my car back like as if it was new from the lot. The business owner Vinny is very professional and passionate about the work that is being done. …",
];

const Testimonials = () => (
  <Box component="section" id="reviews" sx={{ bgcolor: "#fff", color: "#111", py: { xs: 6, md: 9 }, px: { xs: 2.5, md: 6 } }}>
    <Box sx={{ maxWidth: 1240, mx: "auto" }}>
      <Box sx={{ textAlign: "center", mb: 4 }}>
        <Typography sx={{ fontSize: 12, fontWeight: 700, letterSpacing: 2.5, color: "#555", mb: 1.5 }}>CUSTOMER EXPERIENCES</Typography>
        <Typography component="h2" sx={{ fontSize: { xs: 30, md: 40 }, fontWeight: 750, lineHeight: 1.2, mb: 1.5 }}>What our customers say</Typography>
        <Typography sx={{ color: "#555", fontSize: 16 }}>Real feedback from people who trust us with their vehicles.</Typography>
      </Box>
      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "repeat(3, minmax(0, 1fr))" }, gap: 2.5 }}>
        {testimonials.map((review, index) => (
          <Box key={review.name} sx={{ border: "1px solid #ddd", borderTop: "3px solid #e9b45b", bgcolor: "#fafafa", p: { xs: 3, md: 3.5 }, display: "flex", flexDirection: "column", boxShadow: "0 4px 15px rgba(0,0,0,.05)" }}>
            <Typography sx={{ color: "#886019", fontSize: 13, fontWeight: 750, mb: 1.5 }}>{titles[index]}</Typography>
            <Typography component="blockquote" sx={{ m: 0, mb: 3, fontSize: 15, lineHeight: 1.75, color: "#333", flex: 1 }}>“{excerpts[index]}”</Typography>
            <Box sx={{ pt: 2, borderTop: "1px solid #ddd" }}>
              <Typography sx={{ fontSize: 14, fontWeight: 750, textTransform: "capitalize" }}>{review.name.toLowerCase()}</Typography>
            </Box>
          </Box>
        ))}
      </Box>
      <Box sx={{ textAlign: "center", mt: 4 }}>
        <Button endIcon={<OpenInNewIcon fontSize="small" />} href={googleReviews} target="_blank" rel="noopener noreferrer" sx={{ minHeight: 52, px: 3, color: "#111", border: "1px solid #111", borderRadius: 1, fontWeight: 750, letterSpacing: .5, transition: "background-color .2s, color .2s", "&:hover": { bgcolor: "#111", color: "#fff" }, "&:focus-visible": { outline: "2px solid #111", outlineOffset: 4 } }}>Read Our Google Reviews</Button>
      </Box>
    </Box>
  </Box>
);

export default Testimonials;
