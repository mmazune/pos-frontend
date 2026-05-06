import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from "react-router-dom"
import { Home, Auth, Orders, Tables, Menu } from "./pages"
import Header from "./components/shared/Header";
import BottomNav from "./components/shared/BottomNav";
import { AuthProvider, useAuth } from "./context/AuthContext";

// Routes where the global Header / BottomNav should be hidden.
const HIDE_CHROME_ROUTES = ["/auth"];

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return null;
  if (!user) return <Navigate to="/auth" replace />;
  return children;
};

function Layout() {
  const location = useLocation();
  const hideChrome = HIDE_CHROME_ROUTES.includes(location.pathname);

  return (
    <>
      {!hideChrome && <Header />}
      <Routes>
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          }
        />
        <Route path="/auth" element={<Auth />} />
        <Route
          path="/orders"
          element={
            <ProtectedRoute>
              <Orders />
            </ProtectedRoute>
          }
        />
        <Route
          path="/tables"
          element={
            <ProtectedRoute>
              <Tables />
            </ProtectedRoute>
          }
        />
        <Route
          path="/menu"
          element={
            <ProtectedRoute>
              <Menu />
            </ProtectedRoute>
          }
        />
      </Routes>
      {!hideChrome && <BottomNav />}
    </>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <Layout />
      </Router>
    </AuthProvider>
  );
}

export default App
