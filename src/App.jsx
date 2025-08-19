import { lazy, Suspense } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import NavBar from "./components/NavBar";
import HomePage from "./pages/HomePage";
import NotFoundPage from "./pages/NotFoundPage";
import PrivateRoute from "./components/PrivateRoute";
import ErrorBoundary from "./components/ErrorBoundary";
import { LinearProgress, Box } from "@mui/material";

const CharactersPage = lazy(() => import("./pages/CharactersPage"));
const CharacterDetail = lazy(() => import("./pages/CharacterDetails"));
const LocationsPage = lazy(() => import("./pages/LocationPage"));
const LocationDetail = lazy(() => import("./pages/LocationDetails"));
const EpisodesPage = lazy(() => import("./pages/EpisodesPage"));
const EpisodeDetail = lazy(() => import("./pages/EpisodeDetails"));
const LoginPage = lazy(() => import("./pages/AuthPage"));
const RegisterPage = lazy(() => import("./pages/RegisterPage"));

function Loading() {
  return (
    <Box sx={{ width: "100%" }}>
      <LinearProgress />
    </Box>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <NavBar />
        <ErrorBoundary>
          <Suspense fallback={<Loading />}>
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
          </Suspense>
        </ErrorBoundary>
      </Router>
    </AuthProvider>
  );
}
