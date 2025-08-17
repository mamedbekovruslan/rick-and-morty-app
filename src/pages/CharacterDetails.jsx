import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Card,
  CardMedia,
  CardContent,
  Container,
} from "@mui/material";

export default function CharacterDetail() {
  const { id } = useParams();
  const [character, setCharacter] = useState(null);

  useEffect(() => {
    fetch("/data/characters.json")
      .then((response) => response.json())
      .then((data) => {
        const foundCharacter = data.find((c) => c.id === parseInt(id));
        setCharacter(foundCharacter);
      });
  }, [id]);

  if (!character) return <div>Загрузка...</div>;

  return (
    <Container maxWidth="md">
      <Box sx={{ my: 4 }}>
        <Typography variant="h3" component="h1" gutterBottom>
          {character.name}
        </Typography>
        <Card sx={{ maxWidth: 600 }}>
          <CardMedia
            component="img"
            height="500"
            image={character.image}
            alt={character.name}
          />
          <CardContent>
            <Typography variant="body1">
              <strong>Статус:</strong> {character.status}
            </Typography>
            <Typography variant="body1">
              <strong>Вид:</strong> {character.species}
            </Typography>
            <Typography variant="body1">
              <strong>Тип:</strong> {character.type || "Не указан"}
            </Typography>
            <Typography variant="body1">
              <strong>Пол:</strong> {character.gender}
            </Typography>
          </CardContent>
        </Card>
      </Box>
    </Container>
  );
}
