import { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import {
  List,
  ListItem,
  ListItemText,
  Container,
  Typography,
  CircularProgress,
  Box,
  Alert,
} from "@mui/material";
import { useInView } from "react-intersection-observer";

export default function LocationsPage() {
  const [locations, setLocations] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [ref, inView] = useInView();

  const fetchLocations = useCallback(async () => {
    if (!hasMore || loading) return;

    setLoading(true);
    try {
      const response = await fetch(
        `https://rickandmortyapi.com/api/location?page=${page}`
      );
      if (!response.ok) throw new Error("Ошибка загрузки");

      const data = await response.json();
      setLocations((prev) => [...prev, ...data.results]);
      setHasMore(data.info.next !== null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [page, hasMore, loading]);

  useEffect(() => {
    fetchLocations();
  }, [fetchLocations]);

  useEffect(() => {
    if (inView && hasMore) {
      setPage((prev) => prev + 1);
    }
  }, [inView, hasMore]);

  return (
    <Container maxWidth="md">
      <Typography variant="h4" component="h1" sx={{ my: 4 }}>
        Локации
      </Typography>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      <List>
        {locations.map((location) => (
          <ListItem
            key={location.id}
            component={Link}
            to={`/locations/${location.id}`}
            sx={{
              "&:hover": { backgroundColor: "#f5f5f5" },
              textDecoration: "none",
              color: "inherit",
            }}
          >
            <ListItemText
              primary={location.name}
              secondary={`${location.type} - ${location.dimension}`}
            />
          </ListItem>
        ))}
      </List>

      <Box ref={ref} sx={{ py: 4, display: "flex", justifyContent: "center" }}>
        {loading && <CircularProgress />}
        {!hasMore && (
          <Typography variant="body1" color="text.secondary">
            Все локации загружены
          </Typography>
        )}
      </Box>
    </Container>
  );
}
