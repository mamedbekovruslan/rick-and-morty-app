import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { Box, Typography, Container } from "@mui/material";

export default function LocationDetail() {
  const { id } = useParams();
  const [location, setLocation] = useState(null);

  useEffect(() => {
    fetch("/data/location.json")
      .then((response) => response.json())
      .then((data) => {
        const foundLocation = data.find((l) => l.id === parseInt(id));
        setLocation(foundLocation);
      });
  }, [id]);

  if (!location) return <div>Загрузка...</div>;

  return (
    <Container maxWidth="md">
      <Box sx={{ my: 4 }}>
        <Typography variant="h3" component="h1" gutterBottom>
          {location.name}
        </Typography>
        <Typography variant="body1">
          <strong>Тип:</strong> {location.type}
        </Typography>
        <Typography variant="body1">
          <strong>Измерение:</strong> {location.dimension || "Неизвестно"}
        </Typography>
      </Box>
    </Container>
  );
}
