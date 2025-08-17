import { Container, Typography, Button } from "@mui/material";
import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <Container maxWidth="md">
      <Typography variant="h3" component="h1" gutterBottom>
        404 - Страница не найдена
      </Typography>
      <Typography variant="body1" paragraph>
        Похоже, вы пытаетесь попасть в другое измерение!
      </Typography>
      <Button variant="contained" component={Link} to="/">
        Вернуться на главную
      </Button>
    </Container>
  );
}
