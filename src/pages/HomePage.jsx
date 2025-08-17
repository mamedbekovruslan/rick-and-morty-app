import { Container, Typography, Box } from "@mui/material";

export default function HomePage() {
  return (
    <Container maxWidth="md">
      <Box sx={{ my: 4 }}>
        <Typography variant="h3" component="h1" gutterBottom>
          Добро пожаловать во вселенную Рика и Морти!
        </Typography>
        <Typography variant="body1">
          Исследуйте персонажей, локации и эпизоды культового мультсериала.
        </Typography>
      </Box>
    </Container>
  );
}
