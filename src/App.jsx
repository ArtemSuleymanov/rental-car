import { Routes, Route, Navigate } from 'react-router-dom'
import Header from './components/Header/Header';
import Home from './pages/Home/Home';
import Catalog from './pages/Catalog/Catalog';
import CarDetails from './pages/CarDetails/CarDetails';
import AuthPage from './pages/Auth/AuthPage';
import Profile from './pages/Profile/Profile';
import Admin from './pages/Admin/Admin';
import { PrivateRoute, AdminRoute } from './components/RouteGuards';
import Footer from './components/Footer/Footer';
import AboutPage from './pages/AboutUs/AboutUs';
import './App.css';

function App() {
  return (
    <>
    <div className="appWrapper">
      <Header />
      <main className="mainContent">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/catalog" element={<Catalog />} />
        <Route path="/catalog/:id" element={<CarDetails />} />

        <Route path="/login" element={<AuthPage mode="login" />} />
        <Route path="/register" element={<AuthPage mode="register" />} />

        <Route
          path="/profile"
          element={
            <PrivateRoute>
              <Profile />
            </PrivateRoute>
          }
        />
        <Route
          path="/admin"
          element={
            <AdminRoute>
              <Admin />
            </AdminRoute>
          }
        />

        <Route path="/about" element={<AboutPage />} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      </main>
      <Footer />
      </div>
    </>
  );
}

export default App