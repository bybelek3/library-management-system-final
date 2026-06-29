import { AppBar, Box, Button, Container, IconButton, Stack, Toolbar, Tooltip, Typography } from '@mui/material';
import AutoStories from '@mui/icons-material/AutoStories';
import Dashboard from '@mui/icons-material/Dashboard';
import DarkMode from '@mui/icons-material/DarkMode';
import Login from '@mui/icons-material/Login';
import Logout from '@mui/icons-material/Logout';
import LightMode from '@mui/icons-material/LightMode';
import MenuBook from '@mui/icons-material/MenuBook';
import PersonAdd from '@mui/icons-material/PersonAdd';
import ReceiptLong from '@mui/icons-material/ReceiptLong';
import Info from '@mui/icons-material/Info';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../state/AuthContext';
import { useThemeMode } from '../state/ThemeModeContext';

export default function Layout({ children }: { children: React.ReactNode }) {
  const { user, logout } = useAuth();
  const { mode, toggleMode } = useThemeMode();
  const navigate = useNavigate();

  const signOut = () => {
    logout();
    navigate('/login');
  };

  return (
    <Box>
      <AppBar position="sticky" color="inherit" elevation={1}>
        <Toolbar className="toolbar">
          <Stack direction="row" spacing={1.5} alignItems="center">
            <AutoStories color="primary" />
            <Typography variant="h6" color="primary" fontWeight={800}>Library MS</Typography>
          </Stack>
          <Stack direction="row" spacing={1} alignItems="center" className="nav-actions">
            <Button component={RouterLink} to="/" startIcon={<Dashboard />}>Dashboard</Button>
            <Button component={RouterLink} to="/books" startIcon={<MenuBook />}>Catalog</Button>
            {user && <Button component={RouterLink} to="/loans" startIcon={<ReceiptLong />}>My loans</Button>}
            {user?.role === 'LIBRARIAN' && <Button component={RouterLink} to="/librarian" startIcon={<Dashboard />}>Librarian</Button>}
            <Button component={RouterLink} to="/about" startIcon={<Info />}>Report</Button>
            <Tooltip title={mode === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}>
              <IconButton color="primary" onClick={toggleMode}>{mode === 'light' ? <DarkMode /> : <LightMode />}</IconButton>
            </Tooltip>
            {!user && <Button component={RouterLink} to="/login" startIcon={<Login />}>Login</Button>}
            {!user && <Button component={RouterLink} to="/register" startIcon={<PersonAdd />}>Register</Button>}
            {user && <Button color="secondary" onClick={signOut} startIcon={<Logout />}>{user.username}</Button>}
          </Stack>
        </Toolbar>
      </AppBar>
      <Container maxWidth="xl" className="page">
        {children}
      </Container>
    </Box>
  );
}
