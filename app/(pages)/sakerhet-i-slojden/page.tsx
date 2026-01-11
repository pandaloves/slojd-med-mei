import { Container, Typography, Box } from "@mui/material";

export default function SakerhetISlojden() {
  return (
    <Container maxWidth="lg">
      <Box sx={{ my: 4 }}>
        <Typography variant="h2" component="h1" gutterBottom>
          Säkerhet i slöjden
        </Typography>
        <Typography variant="body1">
          Viktig information om säkerhet i slöjdsalen...
        </Typography>
      </Box>
    </Container>
  );
}
