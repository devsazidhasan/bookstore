import React from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { SnackbarProvider } from 'notistack';
import { useAuth } from './context/authContext';

// Components
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import PrivateRoute from './components/common/PrivateRoute';
import ErrorBoundary from './components/common/ErrorBoundary';
import ScrollToTop from './components/common/ScrollToTop';

// Pages
import HomePage from './pages/HomePage';
import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';
import ForgotPasswordPage from './pages/auth/ForgotPasswordPage';
import ResetPasswordPage from './pages/auth/ResetPasswordPage';
import BookListPage from './pages/books/BookListPage';
import BookDetailsPage from './pages/books/BookDetailsPage';
import CartPage from './pages/orders/CartPage';
import CheckoutPage from './pages/orders/CheckoutPage';
import OrderHistoryPage from './pages/orders/OrderHistoryPage';
import ProfilePage from './pages/user/ProfilePage';
import NotFoundPage from './pages/NotFoundPage';

// Context Providers
import { AuthProvider } from './context/authContext';
import { CartProvider } from './context/cartContext';

// Theme
const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#dc004e',
    },
    background: {
      default: '#f5f5f5',
    },
  },
  typography: {
    fontFamily: [
      '-apple-system',
      'BlinkMacSystemFont',
      '"Segoe UI"',
      'Roboto',
      '"Helvetica Neue"',
      'Arial',
      'sans-serif',
    ].join(','),
    h1: {
      fontWeight: 500,
    },
    h2: {
      fontWeight: 500,
    },
    h3: {
      fontWeight: 500,
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          borderRadius: 8,
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          boxShadow: '0 4px 20px 0 rgba(0,0,0,0.05)',
        },
      },
    },
  },
});

// Layout component to handle common layout
const Layout = ({ children }) => (
  <div className="app">
    <Navbar />
    <main className="main-content">
      {children}
    </main>
    <Footer />
  </div>
);

// Public route wrapper
const PublicRoute = ({ children }) => {
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  if (isAuthenticated) {
    return <Navigate to="/" state={{ from: location }} replace />;
  }

  return children;
};

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <SnackbarProvider 
        maxSnack={3}
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
        autoHideDuration={5000}
      >
        <ErrorBoundary>
          <AuthProvider>
            <CartProvider>
              <ScrollToTop />
              <Routes>
                {/* Public Routes */}
                <Route path="/" element={
                  <Layout>
                    <HomePage />
                  </Layout>
                } />
                
                <Route path="/login" element={
                  <PublicRoute>
                    <Layout>
                      <LoginPage />
                    </Layout>
                  </PublicRoute>
                } />
                
                <Route path="/register" element={
                  <PublicRoute>
                    <Layout>
                      <RegisterPage />
                    </Layout>
                  </PublicRoute>
                } />
                
                <Route path="/forgot-password" element={
                  <PublicRoute>
                    <Layout>
                      <ForgotPasswordPage />
                    </Layout>
                  </PublicRoute>
                } />
                
                <Route path="/reset-password/:token" element={
                  <PublicRoute>
                    <Layout>
                      <ResetPasswordPage />
                    </Layout>
                  </PublicRoute>
                } />
                
                <Route path="/books" element={
                  <Layout>
                    <BookListPage />
                  </Layout>
                } />
                
                <Route path="/books/:id" element={
                  <Layout>
                    <BookDetailsPage />
                  </Layout>
                } />
                
                {/* Protected Routes */}
                <Route element={
                  <PrivateRoute>
                    <Layout />
                  </PrivateRoute>
                }>
                  <Route path="/cart" element={<CartPage />} />
                  <Route path="/checkout" element={<CheckoutPage />} />
                  <Route path="/orders" element={<OrderHistoryPage />} />
                  <Route path="/profile" element={<ProfilePage />} />
                </Route>
                
                {/* 404 Route */}
                <Route path="/404" element={
                  <Layout>
                    <NotFoundPage />
                  </Layout>
                } />
                
                <Route path="*" element={
                  <Navigate to="/404" replace />
                } />
              </Routes>
            </CartProvider>
          </AuthProvider>
        </ErrorBoundary>
      </SnackbarProvider>
    </ThemeProvider>
  );
}

export default App;
