import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  List,
  ListItem,
  ListItemText,
  Container,
  Typography,
} from "@mui/material";

export default function LocationsPage() {
  const [locations, setLocations] = useState([]);

  useEffect(() => {
    fetch("/data/location.json")
      .then((response) => response.json())
      .then((data) => setLocations(data));
  }, []);

  return (
    <Container maxWidth="md">
      <Typography variant="h4" component="h1" sx={{ my: 4 }}>
        Локации
      </Typography>
      <List>
        {locations.map((location) => (
          <ListItem
            key={location.id}
            component={Link}
            to={`/locations/${location.id}`}
          >
            <ListItemText
              primary={location.name}
              secondary={`${location.type} - ${location.dimension}`}
            />
          </ListItem>
        ))}
      </List>
    </Container>
  );
}
