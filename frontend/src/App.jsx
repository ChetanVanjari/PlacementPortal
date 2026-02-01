import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider, createTheme, CssBaseline } from '@mui/material';
import { AuthProvider } from './context/AuthContext';
import { NotificationProvider } from './context/NotificationContext';
import { PrivateRoute, PublicRoute } from './components/common/PrivateRoute';
import ErrorBoundary from './components/common/ErrorBoundary';

// Placeholder pages (to be replaced)
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import StudentDashboard from './pages/student/Dashboard';
import RecruiterDashboard from './pages/recruiter/Dashboard';
import AdminDashboard from './pages/admin/Dashboard';
import PlacementGallery from './pages/public/PlacementGallery';
import Unauthorized from './pages/Unauthorized';

// Create sage green theme
const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#819A91',
      light: '#A7C1A8',
      dark: '#6B8F71',
    },
    secondary: {
      main: '#D1D8BE',
      light: '#EEEFE0',
      dark: '#A7C1A8',
    },
    background: {
      default: '#1a2420',
      paper: '#2D3A36',
    },
    success: {
      main: '#6B8F71',
    },
    warning: {
      main: '#D4A574',
    },
    error: {
      main: '#C17B7B',
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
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
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: 12,
        },
      },
    },
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <NotificationProvider>
        <AuthProvider>
          <Router>
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<Navigate to="/placement-gallery" replace />} />
              <Route path="/placement-gallery" element={<PlacementGallery />} />

              {/* Auth Routes */}
              <Route path="/login" element={
                <PublicRoute>
                  <Login />
                </PublicRoute>
              } />
              <Route path="/register" element={
                <PublicRoute>
                  <Register />
                </PublicRoute>
              } />

              {/* Student Routes */}
              <Route path="/student/*" element={
                <PrivateRoute allowedRoles={['student']}>
                  <StudentDashboard />
                </PrivateRoute>
              } />

              {/* Recruiter Routes */}
              <Route path="/recruiter/*" element={
                <PrivateRoute allowedRoles={['recruiter']}>
                  <RecruiterDashboard />
                </PrivateRoute>
              } />

              {/* Admin Routes */}
              <Route path="/admin/*" element={
                <PrivateRoute allowedRoles={['admin']}>
                  <AdminDashboard />
                </PrivateRoute>
              } />

              {/* Error Routes */}
              <Route path="/unauthorized" element={<Unauthorized />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Router>
        </AuthProvider>
      </NotificationProvider>
    </ThemeProvider>
  );
}

export default App;
