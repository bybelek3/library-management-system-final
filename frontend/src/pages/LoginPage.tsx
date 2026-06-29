import { Alert, Button, Paper, Stack, TextField, Typography } from '@mui/material';
import Login from '@mui/icons-material/Login';
import { FormEvent, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiMessage } from '../api/client';
import { useAuth } from '../state/AuthContext';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState('reader');
  const [password, setPassword] = useState('reader123');
  const [error, setError] = useState('');

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setError('');
    try {
      await login(username, password);
      navigate('/');
    } catch (err) {
      setError(apiMessage(err));
    }
  };

  return (
    <Paper className="auth-panel" component="form" onSubmit={submit}>
      <Stack spacing={2.2}>
        <Typography variant="h4" fontWeight={800}>Login</Typography>
        {error && <Alert severity="error">{error}</Alert>}
        <TextField label="Username" value={username} onChange={(e) => setUsername(e.target.value)} required />
        <TextField label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        <Button type="submit" variant="contained" size="large" startIcon={<Login />}>Login</Button>
      </Stack>
    </Paper>
  );
}
