import { Alert, Button, Paper, Stack, TextField, Typography } from '@mui/material';
import PersonAdd from '@mui/icons-material/PersonAdd';
import { FormEvent, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiFieldErrors, apiMessage } from '../api/client';
import { useAuth } from '../state/AuthContext';

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: '', password: '', email: '', fullName: '' });
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [error, setError] = useState('');

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setError('');
    setFieldErrors({});
    try {
      await register(form);
      navigate('/');
    } catch (err) {
      setFieldErrors(apiFieldErrors(err));
      setError(apiMessage(err));
    }
  };

  return (
    <Paper className="auth-panel" component="form" onSubmit={submit}>
      <Stack spacing={2.2}>
        <Typography variant="h4" fontWeight={800}>Register reader</Typography>
        {error && <Alert severity="error">{error}</Alert>}
        <TextField label="Username" value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} error={!!fieldErrors.username} helperText={fieldErrors.username} required />
        <TextField label="Full name" value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} error={!!fieldErrors.fullName} helperText={fieldErrors.fullName} required />
        <TextField label="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} error={!!fieldErrors.email} helperText={fieldErrors.email} required />
        <TextField label="Password" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} error={!!fieldErrors.password} helperText={fieldErrors.password} required />
        <Button type="submit" variant="contained" size="large" startIcon={<PersonAdd />}>Create reader account</Button>
      </Stack>
    </Paper>
  );
}
