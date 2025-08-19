import { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import {
  Grid,
  Card,
  CardMedia,
  CardContent,
  Typography,
  Container,
  CircularProgress,
  Box,
  Alert,
} from "@mui/material";
import { useInView } from "react-intersection-observer";

export default function CharactersPage() {
  const [characters, setCharacters] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [ref, inView] = useInView();

  const fetchCharacters = useCallback(async () => {
    if (!hasMore || loading) return;

    setLoading(true);
    try {
      const response = await fetch(
        `https://rickandmortyapi.com/api/character?page=${page}`
      );
      if (!response.ok) throw new Error("Ошибка загрузки");

      const data = await response.json();
      setCharacters((prev) => [...prev, ...data.results]);
      setHasMore(data.info.next !== null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [page, hasMore, loading]);

  useEffect(() => {
    fetchCharacters();
  }, [fetchCharacters]);

  useEffect(() => {
    if (inView && hasMore) {
      setPage((prev) => prev + 1);
    }
  }, [inView, hasMore]);

  return (
    <Container maxWidth="lg">
      <Typography variant="h4" component="h1" sx={{ my: 4 }}>
        Персонажи
      </Typography>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      <Grid container spacing={4} justifyContent="space-between">
        {characters.map((character) => (
          <Grid item key={character.id} xs={12} sm={6} md={4}>
            <Card
              sx={{ height: "100%", display: "flex", flexDirection: "column" }}
            >
              <CardMedia
                component="img"
                height="300"
                image={character.image}
                alt={character.name}
                sx={{ objectFit: "cover" }}
              />
              <CardContent>
                <Typography
                  gutterBottom
                  variant="h5"
                  component="div"
                  maxWidth="200px"
                >
                  <Link
                    to={`/characters/${character.id}`}
                    style={{ textDecoration: "none", color: "inherit" }}
                  >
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

      <Box ref={ref} sx={{ py: 4, display: "flex", justifyContent: "center" }}>
        {loading && <CircularProgress />}
        {!hasMore && (
          <Typography variant="body1" color="text.secondary">
            Все персонажи загружены
          </Typography>
        )}
      </Box>
    </Container>
  );
}
