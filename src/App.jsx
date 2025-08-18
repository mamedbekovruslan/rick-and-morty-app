import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import NavBar from "./components/NavBar";
import HomePage from "./pages/HomePage";
import CharactersPage from "./pages/CharactersPage";
import CharacterDetail from "./pages/CharacterDetails";
import LocationsPage from "./pages/LocationPage";
import LocationDetail from "./pages/LocationDetails";
import EpisodesPage from "./pages/EpisodesPage";
import EpisodeDetail from "./pages/EpisodeDetails";
import LoginPage from "./pages/AuthPage";
import RegisterPage from "./pages/RegisterPage";
import NotFoundPage from "./pages/NotFoundPage";
import PrivateRoute from "./components/PrivateRoute";

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <NavBar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          <Route
            path="/characters"
            element={
              <PrivateRoute>
                <CharactersPage />
              </PrivateRoute>
            }
          />

          <Route
            path="/characters/:id"
            element={
              <PrivateRoute>
                <CharacterDetail />
              </PrivateRoute>
            }
          />

          <Route
            path="/locations"
            element={
              <PrivateRoute>
                <LocationsPage />
              </PrivateRoute>
            }
          />

          <Route
            path="/locations/:id"
            element={
              <PrivateRoute>
                <LocationDetail />
              </PrivateRoute>
            }
          />

          <Route
            path="/episodes"
            element={
              <PrivateRoute>
                <EpisodesPage />
              </PrivateRoute>
            }
          />

          <Route
            path="/episodes/:id"
            element={
              <PrivateRoute>
                <EpisodeDetail />
              </PrivateRoute>
            }
          />

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}
