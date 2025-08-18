import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (e) {
        console.error("Failed to parse user data", e);
        localStorage.removeItem("user");
      }
    }
    setLoading(false);
  }, []);

  const login = (email, password) => {
    try {
      const users = getUsersFromStorage();
      const foundUser = users.find(
        (u) => u.email === email && u.password === password
      );

      if (foundUser) {
        setUser(foundUser);
        localStorage.setItem("user", JSON.stringify(foundUser));
        return true;
      }
    } catch (e) {
      console.error("Login error", e);
    }
    return false;
  };

  const register = (email, password, name) => {
    try {
      const users = getUsersFromStorage();

      if (users.some((u) => u.email === email)) {
        return false;
      }

      const newUser = { email, password, name, id: Date.now() };
      const updatedUsers = [...users, newUser];
      localStorage.setItem("users", JSON.stringify(updatedUsers));
      return true;
    } catch (e) {
      console.error("Registration error", e);
      return false;
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  const getUsersFromStorage = () => {
    try {
      const usersJson = localStorage.getItem("users");
      return usersJson ? JSON.parse(usersJson) : [];
    } catch (e) {
      console.error("Error reading users from storage", e);
      return [];
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
