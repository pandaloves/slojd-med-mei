import { Box, Typography, Avatar, Paper } from "@mui/material";
import Image from "next/image";
export default function OmMigPage() {
  return (
    <Box>
      <Typography variant="h3" gutterBottom sx={{ mb: 4 }}>
        Om mig
      </Typography>

      <Paper sx={{ p: 4, mb: 4 }}>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            mb: 4,
            flexDirection: { xs: "column", md: "row" },
          }}
        >
          <Avatar
            sx={{
              width: 180,
              height: 180,
              mr: { md: 4 },
              mb: { xs: 3, md: 0 },
              border: "4px solid",
              borderColor: "primary.main",
            }}
          >
            <Image
              src="/img/profile.jpg"
              alt="Meiying Hu"
              width={180}
              height={180}
              style={{ objectFit: "cover" }}
              priority
            />
          </Avatar>

          <Box sx={{ textAlign: { xs: "center", md: "left" } }}>
            <Typography variant="h4" gutterBottom>
              Meiying Hu
            </Typography>
            <Typography variant="h6" color="primary" gutterBottom>
              Slöjdlärare
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Textilslöjd • Pedagogik • Kreativitet
            </Typography>
          </Box>
        </Box>

        <Typography variant="h6">
          Hej! Jag heter Mei och jag är slöjdlärare med passion för textilkonst
          och pedagogik. Med över 20 års erfarenhet av undervisning, delar jag
          här mina erfarenheter, projektidéer och pedagogiska tankar. Jag tror
          starkt på slöjdens betydelse för att utveckla kreativitet, tålamod och
          problemlösningsförmåga.
        </Typography>

        <Typography variant="h6">
          På denna blogg hittar du allt från enkla nybörjarprojekt till mer
          avancerade tekniker och inspiration från elevernas arbete.
        </Typography>

        <Box
          sx={{
            mt: 4,
            p: 3,
            backgroundColor: "background.default",
            borderRadius: 2,
          }}
        >
          <Typography variant="h6" gutterBottom color="primary">
            Mina specialiteter:
          </Typography>
          <ul>
            <li>
              <Typography>Vävning och vävtekniker</Typography>
            </li>
            <li>
              <Typography>Broderi och handarbete</Typography>
            </li>
            <li>
              <Typography>Syråd och mönsterkonstruktion</Typography>
            </li>
            <li>
              <Typography>Återanvändning och upcycling</Typography>
            </li>
            <li>
              <Typography>Pedagogisk slöjdplanering</Typography>
            </li>
          </ul>
        </Box>
      </Paper>

      <Paper sx={{ p: 4, mt: 4 }}>
        <Typography variant="h5" gutterBottom color="primary">
          Min resa i slöjden
        </Typography>
        <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap", mt: 2 }}>
          <Box
            sx={{
              width: 120,
              height: 120,
              borderRadius: 2,
              overflow: "hidden",
              position: "relative",
            }}
          >
            <Image
              src="/img/my-work-1.jpg"
              alt="Mitt arbete 1"
              fill
              style={{ objectFit: "cover" }}
            />
          </Box>
          <Box
            sx={{
              width: 120,
              height: 120,
              borderRadius: 2,
              overflow: "hidden",
              position: "relative",
            }}
          >
            <Image
              src="/img/my-work-2.jpg"
              alt="Mitt arbete 2"
              fill
              style={{ objectFit: "cover" }}
            />
          </Box>
          <Box
            sx={{
              width: 120,
              height: 120,
              borderRadius: 2,
              overflow: "hidden",
              position: "relative",
            }}
          >
            <Image
              src="/img/my-work-3.jpg"
              alt="Mitt arbete 3"
              fill
              style={{ objectFit: "cover" }}
            />
          </Box>
        </Box>
      </Paper>
    </Box>
  );
}
