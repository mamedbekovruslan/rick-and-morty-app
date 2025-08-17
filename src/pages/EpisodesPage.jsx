import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  List,
  ListItem,
  ListItemText,
  Container,
  Typography,
} from "@mui/material";

export default function EpisodesPage() {
  const [episodes, setEpisodes] = useState([]);

  useEffect(() => {
    fetch("/data/episode.json")
      .then((response) => response.json())
      .then((data) => setEpisodes(data));
  }, []);

  return (
    <Container maxWidth="md">
      <Typography variant="h4" component="h1" sx={{ my: 4 }}>
        Эпизоды
      </Typography>
      <List>
        {episodes.map((episode) => (
          <ListItem
            key={episode.id}
            component={Link}
            to={`/episodes/${episode.id}`}
            sx={{
              "&:hover": {
                backgroundColor: "#f5f5f5",
              },
            }}
          >
            <ListItemText
              primary={`${episode.episode} - ${episode.name}`}
              secondary={`Дата выхода: ${episode.air_date}`}
            />
          </ListItem>
        ))}
      </List>
    </Container>
  );
}
