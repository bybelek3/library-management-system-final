import { Alert, Box, Button, Chip, Dialog, DialogActions, DialogContent, DialogTitle, MenuItem, Paper, Stack, Tab, Tabs, Table, TableBody, TableCell, TableHead, TableRow, TextField, Typography } from '@mui/material';
import Add from '@mui/icons-material/Add';
import Delete from '@mui/icons-material/Delete';
import Edit from '@mui/icons-material/Edit';
import KeyboardReturn from '@mui/icons-material/KeyboardReturn';
import Save from '@mui/icons-material/Save';
import Search from '@mui/icons-material/Search';
import { FormEvent, useEffect, useState } from 'react';
import { api, apiFieldErrors, apiMessage } from '../api/client';
import { Book, ExternalBook, Loan, Role, User } from '../types';

const emptyBook = { isbn: '', title: '', author: '', publisher: '', yearPublished: new Date().getFullYear(), availableCopies: 1, genre: '', summary: '', coverImageUrl: '' };

export default function LibrarianDashboard() {
  const [tab, setTab] = useState(0);
  const [books, setBooks] = useState<Book[]>([]);
  const [loans, setLoans] = useState<Loan[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [bookForm, setBookForm] = useState(emptyBook);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [externalQuery, setExternalQuery] = useState('');
  const [externalBooks, setExternalBooks] = useState<ExternalBook[]>([]);
  const [userDialog, setUserDialog] = useState(false);
  const [userForm, setUserForm] = useState({ username: '', password: '', email: '', fullName: '', role: 'READER' as Role });

  const load = async () => {
    const [bookRes, loanRes, userRes] = await Promise.all([api.get<Book[]>('/books'), api.get<Loan[]>('/loans/active'), api.get<User[]>('/users')]);
    setBooks(bookRes.data);
    setLoans(loanRes.data);
    setUsers(userRes.data);
  };

  useEffect(() => { load().catch((err) => setError(apiMessage(err))); }, []);

  const resetBook = () => {
    setBookForm(emptyBook);
    setEditingId(null);
    setFieldErrors({});
  };

  const submitBook = async (event: FormEvent) => {
    event.preventDefault();
    setError('');
    setNotice('');
    setFieldErrors({});
    try {
      if (editingId) {
        await api.put(`/books/${editingId}`, bookForm);
        setNotice('Book updated.');
      } else {
        await api.post('/books', bookForm);
        setNotice('Book added.');
      }
      resetBook();
      load();
    } catch (err) {
      setFieldErrors(apiFieldErrors(err));
      setError(apiMessage(err));
    }
  };

  const editBook = (book: Book) => {
    setEditingId(book.id);
    setBookForm({
      isbn: book.isbn,
      title: book.title,
      author: book.author,
      publisher: book.publisher || '',
      yearPublished: book.yearPublished,
      availableCopies: book.availableCopies,
      genre: book.genre || '',
      summary: book.summary || '',
      coverImageUrl: book.coverImageUrl || ''
    });
    setTab(0);
  };

  const deleteBook = async (id: number) => {
    await api.delete(`/books/${id}`);
    setNotice('Book deleted.');
    load();
  };

  const searchExternalBooks = async (event: FormEvent) => {
    event.preventDefault();
    setError('');
    try {
      const { data } = await api.get<ExternalBook[]>(`/external-books/search?query=${encodeURIComponent(externalQuery)}`);
      setExternalBooks(data);
    } catch (err) {
      setError(apiMessage(err));
    }
  };

  const useExternalBook = (book: ExternalBook) => {
    setBookForm({
      isbn: book.isbn || bookForm.isbn,
      title: book.title || bookForm.title,
      author: book.author || bookForm.author,
      publisher: book.publisher || '',
      yearPublished: book.yearPublished || new Date().getFullYear(),
      availableCopies: bookForm.availableCopies,
      genre: bookForm.genre,
      summary: book.summary || '',
      coverImageUrl: book.coverImageUrl || ''
    });
    setNotice('External book data copied into the form. Review it before saving.');
  };

  const returnLoan = async (id: number) => {
    setError('');
    try {
      await api.put(`/loans/${id}/return`);
      setNotice('Return processed.');
      load();
    } catch (err) {
      setError(apiMessage(err));
    }
  };

  const createUser = async () => {
    setError('');
    try {
      await api.post('/users', userForm);
      setUserDialog(false);
      setUserForm({ username: '', password: '', email: '', fullName: '', role: 'READER' });
      setNotice('User created.');
      load();
    } catch (err) {
      setError(apiMessage(err));
    }
  };

  const deleteUser = async (id: number) => {
    await api.delete(`/users/${id}`);
    setNotice('User deleted.');
    load();
  };

  return (
    <Stack spacing={2.5}>
      <Box>
        <Typography variant="h4" fontWeight={900}>Librarian dashboard</Typography>
        <Typography color="text.secondary">Manage the catalog, active returns, and user accounts.</Typography>
      </Box>
      {error && <Alert severity="error">{error}</Alert>}
      {notice && <Alert severity="success">{notice}</Alert>}
      <Tabs value={tab} onChange={(_, value) => setTab(value)}>
        <Tab label="Books" />
        <Tab label="Returns" />
        <Tab label="Users" />
      </Tabs>
      {tab === 0 && (
        <Stack spacing={2}>
          <Paper className="section-panel" component="form" onSubmit={submitBook}>
            <Typography variant="h6" fontWeight={800}>{editingId ? 'Edit book' : 'Add book'}</Typography>
            <Box className="form-grid">
              {(['isbn', 'title', 'author', 'publisher', 'genre', 'coverImageUrl'] as const).map((field) => (
                <TextField key={field} label={field} value={bookForm[field]} onChange={(e) => setBookForm({ ...bookForm, [field]: e.target.value })} error={!!fieldErrors[field]} helperText={fieldErrors[field]} required={['isbn', 'title', 'author'].includes(field)} />
              ))}
              <TextField label="Year" type="number" value={bookForm.yearPublished} onChange={(e) => setBookForm({ ...bookForm, yearPublished: Number(e.target.value) })} error={!!fieldErrors.yearPublished} helperText={fieldErrors.yearPublished} />
              <TextField label="Available copies" type="number" value={bookForm.availableCopies} onChange={(e) => setBookForm({ ...bookForm, availableCopies: Number(e.target.value) })} error={!!fieldErrors.availableCopies} helperText={fieldErrors.availableCopies} />
              <TextField className="wide" label="Summary" value={bookForm.summary} onChange={(e) => setBookForm({ ...bookForm, summary: e.target.value })} multiline minRows={3} />
            </Box>
            <Stack direction="row" spacing={1} mt={2}>
              <Button type="submit" variant="contained" startIcon={<Save />}>{editingId ? 'Save changes' : 'Add book'}</Button>
              {editingId && <Button onClick={resetBook}>Cancel</Button>}
            </Stack>
          </Paper>
          <Paper className="section-panel">
            <Stack spacing={2}>
              <Typography variant="h6" fontWeight={800}>Google Books lookup</Typography>
              <Stack direction={{ xs: 'column', md: 'row' }} spacing={1} component="form" onSubmit={searchExternalBooks}>
                <TextField size="small" label="Title, author, or ISBN" value={externalQuery} onChange={(e) => setExternalQuery(e.target.value)} />
                <Button type="submit" variant="outlined" startIcon={<Search />}>Search external books</Button>
              </Stack>
              {externalBooks.map((book, index) => (
                <Paper className="external-book" key={`${book.isbn}-${index}`}>
                  <Stack direction={{ xs: 'column', md: 'row' }} spacing={1} justifyContent="space-between">
                    <Box>
                      <Typography fontWeight={800}>{book.title || 'Untitled'}</Typography>
                      <Typography color="text.secondary">{book.author || 'Unknown author'} {book.yearPublished ? `- ${book.yearPublished}` : ''}</Typography>
                    </Box>
                    <Button onClick={() => useExternalBook(book)}>Use data</Button>
                  </Stack>
                </Paper>
              ))}
            </Stack>
          </Paper>
          <BookTable books={books} onEdit={editBook} onDelete={deleteBook} />
        </Stack>
      )}
      {tab === 1 && <LoanTable loans={loans} onReturn={returnLoan} />}
      {tab === 2 && (
        <Stack spacing={2}>
          <Button sx={{ alignSelf: 'flex-start' }} variant="contained" startIcon={<Add />} onClick={() => setUserDialog(true)}>Create user</Button>
          <UserTable users={users} onDelete={deleteUser} />
        </Stack>
      )}
      <Dialog open={userDialog} onClose={() => setUserDialog(false)} fullWidth maxWidth="sm">
        <DialogTitle>Create librarian-managed user</DialogTitle>
        <DialogContent className="dialog-stack">
          <TextField label="Username" value={userForm.username} onChange={(e) => setUserForm({ ...userForm, username: e.target.value })} />
          <TextField label="Full name" value={userForm.fullName} onChange={(e) => setUserForm({ ...userForm, fullName: e.target.value })} />
          <TextField label="Email" value={userForm.email} onChange={(e) => setUserForm({ ...userForm, email: e.target.value })} />
          <TextField label="Password" type="password" value={userForm.password} onChange={(e) => setUserForm({ ...userForm, password: e.target.value })} />
          <TextField select label="Role" value={userForm.role} onChange={(e) => setUserForm({ ...userForm, role: e.target.value as Role })}>
            <MenuItem value="READER">Reader</MenuItem>
            <MenuItem value="LIBRARIAN">Librarian</MenuItem>
          </TextField>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setUserDialog(false)}>Cancel</Button>
          <Button variant="contained" onClick={createUser}>Create</Button>
        </DialogActions>
      </Dialog>
    </Stack>
  );
}

function BookTable({ books, onEdit, onDelete }: { books: Book[]; onEdit: (book: Book) => void; onDelete: (id: number) => void }) {
  return (
    <Paper className="table-panel">
      <Table>
        <TableHead><TableRow><TableCell>Title</TableCell><TableCell>ISBN</TableCell><TableCell>Copies</TableCell><TableCell align="right">Actions</TableCell></TableRow></TableHead>
        <TableBody>{books.map((book) => (
          <TableRow key={book.id}><TableCell>{book.title}</TableCell><TableCell>{book.isbn}</TableCell><TableCell>{book.availableCopies}</TableCell><TableCell align="right"><Button startIcon={<Edit />} onClick={() => onEdit(book)}>Edit</Button><Button color="error" startIcon={<Delete />} onClick={() => onDelete(book.id)}>Delete</Button></TableCell></TableRow>
        ))}</TableBody>
      </Table>
    </Paper>
  );
}

function LoanTable({ loans, onReturn }: { loans: Loan[]; onReturn: (id: number) => void }) {
  return (
    <Paper className="table-panel">
      <Table>
        <TableHead><TableRow><TableCell>Book</TableCell><TableCell>User</TableCell><TableCell>Due</TableCell><TableCell>Status</TableCell><TableCell align="right">Return</TableCell></TableRow></TableHead>
        <TableBody>{loans.map((loan) => (
          <TableRow key={loan.id}><TableCell>{loan.bookTitle}</TableCell><TableCell>{loan.username}</TableCell><TableCell>{loan.dueDate}</TableCell><TableCell><Chip size="small" label={loan.status} color={loan.status === 'ACTIVE' ? 'warning' : 'success'} /></TableCell><TableCell align="right"><Button disabled={loan.status === 'RETURNED'} startIcon={<KeyboardReturn />} onClick={() => onReturn(loan.id)}>Process return</Button></TableCell></TableRow>
        ))}</TableBody>
      </Table>
    </Paper>
  );
}

function UserTable({ users, onDelete }: { users: User[]; onDelete: (id: number) => void }) {
  return (
    <Paper className="table-panel">
      <Table>
        <TableHead><TableRow><TableCell>Username</TableCell><TableCell>Full name</TableCell><TableCell>Email</TableCell><TableCell>Role</TableCell><TableCell align="right">Actions</TableCell></TableRow></TableHead>
        <TableBody>{users.map((user) => (
          <TableRow key={user.id}><TableCell>{user.username}</TableCell><TableCell>{user.fullName}</TableCell><TableCell>{user.email}</TableCell><TableCell>{user.role}</TableCell><TableCell align="right"><Button color="error" startIcon={<Delete />} onClick={() => onDelete(user.id)}>Delete</Button></TableCell></TableRow>
        ))}</TableBody>
      </Table>
    </Paper>
  );
}
