import { AppBar, Toolbar, Typography, Button } from "@mui/material";
import { Link } from "react-router-dom";

export default function NavBar() {
  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          <Button color="inherit" component={Link} to="/">
            Рик и Морти
          </Button>
        </Typography>
        <Button color="inherit" component={Link} to="/characters">
          Персонажи
        </Button>
        <Button color="inherit" component={Link} to="/locations">
          Локации
        </Button>
        <Button color="inherit" component={Link} to="/episodes">
          Эпизоды
        </Button>
      </Toolbar>
    </AppBar>
  );
}
