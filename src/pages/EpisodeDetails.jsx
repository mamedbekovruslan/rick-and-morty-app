import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { Box, Typography, Container, Chip, Divider } from "@mui/material";
import { Link } from "react-router-dom";

export default function EpisodeDetail() {
  const { id } = useParams();
  const [episode, setEpisode] = useState(null);
  const [characters, setCharacters] = useState([]);

  useEffect(() => {
    fetch("/data/episode.json")
      .then((response) => response.json())
      .then((data) => {
        const foundEpisode = data.find((e) => e.id === parseInt(id));
        setEpisode(foundEpisode);

        fetch("/data/characters.json")
          .then((res) => res.json())
          .then((chars) => {
            const randomChars = chars
              .sort(() => 0.5 - Math.random())
              .slice(0, 5);
            setCharacters(randomChars);
          });
      });
  }, [id]);

  if (!episode) return <div>Загрузка...</div>;

  return (
    <Container maxWidth="md">
      <Box sx={{ my: 4 }}>
        <Typography variant="h3" component="h1" gutterBottom>
          {episode.name}
        </Typography>

        <Chip label={episode.episode} color="primary" sx={{ mb: 2 }} />

        <Typography variant="body1" paragraph>
          <strong>Дата выхода:</strong> {episode.air_date}
        </Typography>

        <Divider sx={{ my: 3 }} />

        <Typography variant="h5" component="h2" gutterBottom>
          Персонажи в эпизоде:
        </Typography>

        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
          {characters.map((character) => (
            <Chip
              key={character.id}
              label={character.name}
              component={Link}
              to={`/characters/${character.id}`}
              clickable
              variant="outlined"
              sx={{ cursor: "pointer" }}
            />
          ))}
        </Box>
      </Box>
    </Container>
  );
}
