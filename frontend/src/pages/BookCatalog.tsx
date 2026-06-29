import { Alert, Box, Button, Chip, Grid, Paper, Stack, TextField, Typography } from '@mui/material';
import Search from '@mui/icons-material/Search';
import LibraryAdd from '@mui/icons-material/LibraryAdd';
import { useEffect, useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { api, apiMessage } from '../api/client';
import { Book } from '../types';
import { useAuth } from '../state/AuthContext';

export default function BookCatalog() {
  const { user } = useAuth();
  const [books, setBooks] = useState<Book[]>([]);
  const [query, setQuery] = useState('');
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const load = async (q = '') => {
    setError('');
    const url = q.trim() ? `/books/search?query=${encodeURIComponent(q)}` : '/books';
    try {
      const { data } = await api.get<Book[]>(url);
      setBooks(data);
    } catch (err) {
      setError(apiMessage(err));
    }
  };

  useEffect(() => { load(); }, []);

  const borrow = async (bookId: number) => {
    setNotice('');
    setError('');
    try {
      await api.post('/loans/borrow', { bookId });
      setNotice('Book borrowed. Due date is 14 days from today.');
      load(query);
    } catch (err) {
      setError(apiMessage(err));
    }
  };

  return (
    <Stack spacing={3}>
      <Paper className="section-panel">
        <Stack direction={{ xs: 'column', md: 'row' }} spacing={2} alignItems={{ md: 'center' }} justifyContent="space-between">
          <Box>
            <Typography variant="h4" fontWeight={900}>Book catalog</Typography>
            <Typography color="text.secondary">Search by title, author, or ISBN.</Typography>
          </Box>
          <Stack direction="row" spacing={1} component="form" onSubmit={(e) => { e.preventDefault(); load(query); }}>
            <TextField size="small" label="Search" value={query} onChange={(e) => setQuery(e.target.value)} />
            <Button type="submit" variant="contained" startIcon={<Search />}>Search</Button>
          </Stack>
        </Stack>
      </Paper>
      {error && <Alert severity="error">{error}</Alert>}
      {notice && <Alert severity="success">{notice}</Alert>}
      <Grid container spacing={2}>
        {books.map((book) => (
          <Grid item xs={12} md={6} lg={4} key={book.id}>
            <Paper className="book-card">
              <Stack spacing={1.4}>
                <Stack direction="row" justifyContent="space-between" spacing={1}>
                  <Typography variant="h6" fontWeight={800}>{book.title}</Typography>
                  <Chip label={`${book.availableCopies} available`} color={book.availableCopies > 0 ? 'success' : 'default'} size="small" />
                </Stack>
                <Typography color="text.secondary">{book.author} - {book.yearPublished}</Typography>
                <Typography variant="body2" className="summary">{book.summary || book.publisher || book.isbn}</Typography>
                <Stack direction="row" spacing={1}>
                  <Button component={RouterLink} to={`/books/${book.id}`} variant="outlined">Details</Button>
                  {user && <Button disabled={book.availableCopies <= 0} onClick={() => borrow(book.id)} variant="contained" startIcon={<LibraryAdd />}>Borrow</Button>}
                </Stack>
              </Stack>
            </Paper>
          </Grid>
        ))}
      </Grid>
    </Stack>
  );
}
