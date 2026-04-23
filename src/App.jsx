import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { PostsProvider } from "./context/PostsContext";
import { FavoritesProvider } from "./context/FavoritesContext";
import { LikesProvider } from "./context/LikesContext";
import { ToastProvider } from "./context/ToastContext";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import Home from "./pages/Home";
import List from "./pages/List";
import Details from "./pages/Details";
import Login from "./pages/Login";
import Register from "./pages/Register";
import CreatePost from "./pages/CreatePost";
import EditPost from "./pages/EditPost";
import Profile from "./pages/Profile";
import Dashboard from "./pages/Dashboard";
import Favorites from "./pages/Favorites";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <AuthProvider>
      <FavoritesProvider>
        <LikesProvider>
          <ToastProvider>
            <PostsProvider>
              <BrowserRouter>
                <Navbar />
                <main className="main-content">
                  <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/list" element={<List />} />
                    <Route path="/details/:id" element={<Details />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/create" element={
                      <ProtectedRoute><CreatePost /></ProtectedRoute>
                    } />
                    <Route path="/edit/:id" element={
                      <ProtectedRoute><EditPost /></ProtectedRoute>
                    } />
                    <Route path="/profile" element={
                      <ProtectedRoute><Profile /></ProtectedRoute>
                    } />
                    <Route path="/dashboard" element={
                      <ProtectedRoute><Dashboard /></ProtectedRoute>
                    } />
                    <Route path="/favorites" element={
                      <ProtectedRoute><Favorites /></ProtectedRoute>
                    } />
                    <Route path="*" element={<NotFound />} />
                  </Routes>
                </main>
              </BrowserRouter>
            </PostsProvider>
          </ToastProvider>
        </LikesProvider>
      </FavoritesProvider>
    </AuthProvider>
  );
}

export default App;