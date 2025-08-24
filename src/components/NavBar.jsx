import { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Menu,
  MenuItem,
  Box,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import MenuIcon from "@mui/icons-material/Menu";

export default function NavBar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const [anchorEl, setAnchorEl] = useState(null);

  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    logout();
    handleMenuClose();
    navigate("/");
  };

  const handleNavigation = (path) => {
    navigate(path);
    handleMenuClose();
  };
  const authNavItems = [
    { label: "Персонажи", path: "/characters" },
    { label: "Локации", path: "/locations" },
    { label: "Эпизоды", path: "/episodes" },
    { label: `Выйти (${user?.name})`, action: handleLogout },
  ];

  const guestNavItems = [
    { label: "Вход", path: "/login" },
    { label: "Регистрация", path: "/register" },
  ];

  const currentNavItems = user ? authNavItems : guestNavItems;

  return (
    <AppBar position="static">
      <Toolbar>
        <Typography
          variant="h6"
          component="div"
          sx={{
            flexGrow: 1,
            display: "flex",
            alignItems: "center",
          }}
        >
          <Button
            color="inherit"
            component={Link}
            to="/"
            sx={{
              fontSize: { xs: "1rem", sm: "1.25rem" },
              fontWeight: "bold",
              textTransform: "none",
            }}
          >
            Рик и Морти
          </Button>
        </Typography>

        {!isMobile && (
          <Box sx={{ display: "flex", gap: 1 }}>
            {currentNavItems.map((item) =>
              item.action ? (
                <Button
                  key={item.label}
                  color="inherit"
                  onClick={item.action}
                  sx={{ whiteSpace: "nowrap" }}
                >
                  {item.label}
                </Button>
              ) : (
                <Button
                  key={item.label}
                  color="inherit"
                  component={Link}
                  to={item.path}
                  sx={{ whiteSpace: "nowrap" }}
                >
                  {item.label}
                </Button>
              )
            )}
          </Box>
        )}

        {isMobile && (
          <>
            <IconButton
              size="large"
              edge="end"
              color="inherit"
              aria-label="menu"
              onClick={handleMenuOpen}
              sx={{ ml: 2 }}
            >
              <MenuIcon />
            </IconButton>

            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={handleMenuClose}
              PaperProps={{
                sx: {
                  mt: 1.5,
                  minWidth: 200,
                },
              }}
            >
              {currentNavItems.map((item) =>
                item.action ? (
                  <MenuItem
                    key={item.label}
                    onClick={item.action}
                    sx={{ color: "text.primary" }}
                  >
                    {item.label}
                  </MenuItem>
                ) : (
                  <MenuItem
                    key={item.label}
                    onClick={() => handleNavigation(item.path)}
                    sx={{ color: "text.primary" }}
                  >
                    {item.label}
                  </MenuItem>
                )
              )}
            </Menu>
          </>
        )}
      </Toolbar>
    </AppBar>
  );
}
