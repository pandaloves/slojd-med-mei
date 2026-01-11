import { Container, Typography, Box, Paper, Grid } from "@mui/material";
import SchoolIcon from "@mui/icons-material/School";
import BrushIcon from "@mui/icons-material/Brush";
import HandymanIcon from "@mui/icons-material/Handyman";
import GroupsIcon from "@mui/icons-material/Groups";

export default function VarforHarViSlojd() {
  const reasons = [
    {
      icon: <BrushIcon sx={{ fontSize: 40, color: "primary.main" }} />,
      title: "Kreativitet och skapande",
      description:
        "Slöjd utvecklar elevernas kreativa förmåga och ger möjlighet att uttrycka sig genom praktiskt skapande.",
    },
    {
      icon: <HandymanIcon sx={{ fontSize: 40, color: "primary.main" }} />,
      title: "Praktiska färdigheter",
      description:
        "Eleverna lär sig viktiga praktiska färdigheter som de kan använda i vardagen, från att sy knappar till att skapa egna kläder.",
    },
    {
      icon: <SchoolIcon sx={{ fontSize: 40, color: "primary.main" }} />,
      title: "Problemlösning",
      description:
        "Genom slöjdarbete tränar eleverna problemlösning, planering och att gå från idé till färdig produkt.",
    },
    {
      icon: <GroupsIcon sx={{ fontSize: 40, color: "primary.main" }} />,
      title: "Samarbete och social utveckling",
      description:
        "Slöjden främjar samarbete, kommunikation och att ge och ta emot konstruktiv feedback.",
    },
  ];

  return (
    <Container maxWidth="lg">
      <Box sx={{ my: 4 }}>
        <Typography variant="h2" component="h1" gutterBottom sx={{ mb: 3 }}>
          Varför har vi slöjd?
        </Typography>

        <Paper
          elevation={2}
          sx={{ p: 3, mb: 4, backgroundColor: "background.paper" }}
        >
          <Typography variant="body1" paragraph>
            Slöjd är ett centralt ämne i den svenska skolan som kombinerar
            praktiskt hantverk med teoretisk kunskap. Genom textilslöjd får
            eleverna utveckla sin kreativitet, sina manuella färdigheter och sin
            förmåga att planera och genomföra projekt från idé till färdig
            produkt.
          </Typography>
          <Typography variant="body1" paragraph>
            Ämnet slöjd har rötter i den svenska skoltraditionen och är unikt på
            många sätt jämfört med andra länders utbildningssystem. Det ger
            eleverna viktiga livsfärdigheter och bidrar till en hållbar livsstil
            genom att lära ut reparation, återbruk och medvetet konsumtion.
          </Typography>
        </Paper>

        <Typography
          variant="h4"
          component="h2"
          gutterBottom
          sx={{ mt: 4, mb: 3 }}
        >
          Slöjdens betydelse
        </Typography>

        <Grid container spacing={3}>
          {reasons.map((reason, index) => (
            <Grid sx={{ sx: 12, md: 4 }} key={index}>
              <Paper
                elevation={1}
                sx={{
                  p: 3,
                  height: "100%",
                  transition: "transform 0.2s",
                  "&:hover": {
                    transform: "translateY(-4px)",
                    boxShadow: 3,
                  },
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
                  {reason.icon}
                  <Typography variant="h6" component="h3" sx={{ ml: 2 }}>
                    {reason.title}
                  </Typography>
                </Box>
                <Typography variant="body2" color="text.secondary">
                  {reason.description}
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>

        <Paper
          elevation={2}
          sx={{ p: 3, mt: 4, backgroundColor: "secondary.light" }}
        >
          <Typography variant="h5" component="h3" gutterBottom>
            Kopplingen till läroplan
          </Typography>
          <Typography variant="body1" paragraph>
            Enligt Lgr22 ska slöjdundervisningen ge eleverna förutsättningar att
            utveckla:
          </Typography>
          <Box component="ul" sx={{ pl: 3 }}>
            <Typography component="li" variant="body1" paragraph>
              Kunskaper om slöjdmaterial och hur de kan formas och kombineras
            </Typography>
            <Typography component="li" variant="body1" paragraph>
              Förmåga att planera och genomföra slöjdarbete
            </Typography>
            <Typography component="li" variant="body1" paragraph>
              Förmåga att välja och motivera slöjdtekniker och material
            </Typography>
            <Typography component="li" variant="body1" paragraph>
              Kunskaper om slöjdens kulturella traditioner och uttryck
            </Typography>
          </Box>
        </Paper>
      </Box>
    </Container>
  );
}
