import { Container, Typography, Box } from "@mui/material";

export default function PedagogiskPlanering() {
  return (
    <Container maxWidth="lg">
      <Box sx={{ my: 4 }}>
        <Typography variant="h2" component="h1" gutterBottom>
          Pedagogisk planering
        </Typography>
        <Typography variant="body1">
          Här hittar du pedagogiska planeringar för slöjdundervisningen...
        </Typography>
      </Box>
    </Container>
  );
}
