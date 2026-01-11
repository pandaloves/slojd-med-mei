import { Container, Typography, Box } from "@mui/material";

export default function Uppgift() {
  return (
    <Container maxWidth="lg">
      <Box sx={{ my: 4 }}>
        <Typography variant="h2" component="h1" gutterBottom>
          Uppgift
        </Typography>
        <Typography variant="body1">
          Här hittar du aktuella uppgifter och instruktioner...
        </Typography>
      </Box>
    </Container>
  );
}
