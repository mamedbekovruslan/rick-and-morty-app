import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Grid,
  Card,
  CardMedia,
  CardContent,
  Typography,
  Container,
} from "@mui/material";

export default function CharactersPage() {
  const [characters, setCharacters] = useState([]);

  useEffect(() => {
    fetch("/data/characters.json")
      .then((response) => response.json())
      .then((data) => setCharacters(data));
  }, []);

  return (
    <Container maxWidth="lg">
      <Typography variant="h4" component="h1" sx={{ my: 4 }}>
        Персонажи
      </Typography>
      <Grid container spacing={4} justifyContent="space-between">
        {characters.map((character) => (
          <Grid item key={character.id} xs={12} sm={6} md={4}>
            <Card>
              <CardMedia
                component="img"
                height="300"
                image={character.image}
                alt={character.name}
              />
              <CardContent>
                <Typography
                  gutterBottom
                  variant="h5"
                  component="div"
                  maxWidth="176px"
                >
                  <Link to={`/characters/${character.id}`}>
                    {character.name}
                  </Link>
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {character.species} - {character.status}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}
