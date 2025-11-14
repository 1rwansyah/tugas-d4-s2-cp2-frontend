import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import MovieDetail from "./pages/MovieDetail";
import Favorites from "./pages/Favorites";
import Login from "./pages/Login";
import { Button } from "./components/ui/button";
import { Authprovider } from "./context/Authprovider";
import { useAuth } from "./hooks/useAuth";
import PrivateRoute from "./lib/privateRouter";
import ThemeToggle from "./components/ThemeToggle";

function Header() {
  const { token, logout } = useAuth();

  return (
    <div className="w-full flex gap-4 p-4 justify-center border-b mb-8">
      <Button asChild variant="outline">
        <Link to="/">Home</Link>
      </Button>

      {token && (
        <Button asChild variant="outline">
          <Link to="/favorites">Favorites</Link>
        </Button>
      )}

      {token ? (
        <Button variant="destructive" onClick={logout}>
          Logout
        </Button>
      ) : (
        <Button asChild variant="outline">
          <Link to="/login">Login</Link>
        </Button>
      )}
      <ThemeToggle />
    </div>
  );
}

function App() {
  return (
    <Authprovider>
      <BrowserRouter>
        <Header />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route
            path="/favorites"
            element={
              <PrivateRoute>
                <Favorites />
              </PrivateRoute>
            }
          />

          <Route path="/movie/:id" element={<MovieDetail />} />
        </Routes>
      </BrowserRouter>
    </Authprovider>
  );
}

export default App;
