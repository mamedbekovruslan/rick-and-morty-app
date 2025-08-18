import { AppBar, Toolbar, Typography, Button } from "@mui/material";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function NavBar() {
  const { user, logout } = useAuth();

  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          <Button color="inherit" component={Link} to="/">
            Рик и Морти
          </Button>
        </Typography>

        {user ? (
          <>
            <Button color="inherit" component={Link} to="/characters">
              Персонажи
            </Button>
            <Button color="inherit" component={Link} to="/locations">
              Локации
            </Button>
            <Button color="inherit" component={Link} to="/episodes">
              Эпизоды
            </Button>
            <Button color="inherit" onClick={logout}>
              Выйти ({user.name})
            </Button>
          </>
        ) : (
          <>
            <Button color="inherit" component={Link} to="/login">
              Вход
            </Button>
            <Button color="inherit" component={Link} to="/register">
              Регистрация
            </Button>
          </>
        )}
      </Toolbar>
    </AppBar>
  );
}
