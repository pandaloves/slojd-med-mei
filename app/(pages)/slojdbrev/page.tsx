import { Container, Typography, Box } from "@mui/material";

export default function Slojdbrev() {
  return (
    <Container maxWidth="lg">
      <Box sx={{ my: 4 }}>
        <Typography variant="h2" component="h1" gutterBottom>
          Slöjdbrev
        </Typography>
        <Typography variant="body1">
          Här hittar du slöjdbrev och information till vårdnadshavare...
        </Typography>
      </Box>
    </Container>
  );
}
