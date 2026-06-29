import { Alert, Button, Chip, Grid, Paper, Stack, Typography } from '@mui/material';
import MenuBook from '@mui/icons-material/MenuBook';
import ReceiptLong from '@mui/icons-material/ReceiptLong';
import AdminPanelSettings from '@mui/icons-material/AdminPanelSettings';
import { Link as RouterLink } from 'react-router-dom';
import { useAuth } from '../state/AuthContext';

export default function DashboardPage() {
  const { user } = useAuth();

  return (
    <Stack spacing={3}>
      <Paper className="hero-panel">
        <Stack spacing={1.5}>
          <Chip sx={{ alignSelf: 'flex-start' }} color="primary" label="Network Technologies MSc Assignment" />
          <Typography variant="h3" fontWeight={900}>Library Management System</Typography>
          <Typography color="text.secondary" className="hero-copy">
            Browse the catalog, borrow available books, review your own loan history, and let librarians manage returns, users, and the collection.
          </Typography>
          {!user && <Alert severity="info">Guests can browse books. Login as reader to borrow, or as librarian to manage the library.</Alert>}
          {user && <Alert severity="success">Logged in as {user.fullName} ({user.role}).</Alert>}
        </Stack>
      </Paper>
      <Grid container spacing={2}>
        <Grid item xs={12} md={4}>
          <Paper className="dashboard-card">
            <MenuBook color="primary" />
            <Typography variant="h6" fontWeight={800}>Book catalog</Typography>
            <Typography color="text.secondary">Search real backend data by title, author, or ISBN.</Typography>
            <Button component={RouterLink} to="/books" variant="contained">Open catalog</Button>
          </Paper>
        </Grid>
        <Grid item xs={12} md={4}>
          <Paper className="dashboard-card">
            <ReceiptLong color="primary" />
            <Typography variant="h6" fontWeight={800}>My loans</Typography>
            <Typography color="text.secondary">Readers only see loans belonging to their authenticated account.</Typography>
            <Button component={RouterLink} to={user ? '/loans' : '/login'} variant="outlined">{user ? 'View loans' : 'Login first'}</Button>
          </Paper>
        </Grid>
        <Grid item xs={12} md={4}>
          <Paper className="dashboard-card">
            <AdminPanelSettings color="primary" />
            <Typography variant="h6" fontWeight={800}>Librarian tools</Typography>
            <Typography color="text.secondary">Manage books, process returns, and create staff-controlled users.</Typography>
            <Button component={RouterLink} to={user?.role === 'LIBRARIAN' ? '/librarian' : '/login'} variant="outlined">
              {user?.role === 'LIBRARIAN' ? 'Open dashboard' : 'Staff login'}
            </Button>
          </Paper>
        </Grid>
      </Grid>
    </Stack>
  );
}
