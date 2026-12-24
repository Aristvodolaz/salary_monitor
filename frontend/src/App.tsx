import { lazy } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Box, CircularProgress, Typography } from '@mui/material';
import { useAuth } from './context/AuthContext';
import LoginPage from './pages/LoginPage';
import Layout from './components/Layout';

const DashboardPage = lazy(() => import('./pages/DashboardPage'));
const OperationsPage = lazy(() => import('./pages/OperationsPage'));
const AdminPage = lazy(() => import('./pages/AdminPage'));
const NormsPage = lazy(() => import('./pages/NormsPage'));
const WarehouseRatesPage = lazy(() => import('./pages/WarehouseRatesPage'));

function App() {
  const { user, loading } = useAuth();
  const isAdmin = user?.role === 'admin';

  if (loading) {
    return (
      <Box
        sx={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'column',
          gap: 1.5,
        }}
        aria-busy="true"
        aria-live="polite"
      >
        <CircularProgress size={28} />
        <Typography variant="body2" sx={{ color: 'var(--color-text-secondary)' }}>
          Загрузка...
        </Typography>
      </Box>
    );
  }

  return (
    <Routes>
      <Route path="/login" element={!user ? <LoginPage /> : <Navigate to={isAdmin ? '/admin' : '/'} />} />
      
      <Route element={<Layout />}>
        <Route
          path="/"
          element={user ? (isAdmin ? <Navigate to="/admin" replace /> : <DashboardPage />) : <Navigate to="/login" />}
        />
        <Route
          path="/operations"
          element={user ? (isAdmin ? <Navigate to="/admin" replace /> : <OperationsPage />) : <Navigate to="/login" />}
        />
        <Route
          path="/admin"
          element={user?.role === 'admin' ? <AdminPage /> : <Navigate to="/" />}
        />
        <Route
          path="/norms"
          element={user?.role === 'admin' ? <NormsPage /> : <Navigate to="/" />}
        />
        <Route
          path="/rates"
          element={user?.role === 'admin' ? <WarehouseRatesPage /> : <Navigate to="/" />}
        />
        <Route path="*" element={<Navigate to={user ? (isAdmin ? '/admin' : '/') : '/login'} replace />} />
      </Route>
    </Routes>
  );
}

export default App;

