import { Alert, Button, Chip, Paper, Rating, Stack, TextField, Typography } from '@mui/material';
import LibraryAdd from '@mui/icons-material/LibraryAdd';
import RateReview from '@mui/icons-material/RateReview';
import { FormEvent, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { api, apiMessage } from '../api/client';
import { Book, Review } from '../types';
import { useAuth } from '../state/AuthContext';

export default function BookDetails() {
  const { id } = useParams();
  const { user } = useAuth();
  const [book, setBook] = useState<Book | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [reviewForm, setReviewForm] = useState({ rating: 5, comment: '' });

  const load = async () => {
    const [bookRes, reviewRes] = await Promise.all([
      api.get<Book>(`/books/${id}`),
      api.get<Review[]>(`/books/${id}/reviews`)
    ]);
    setBook(bookRes.data);
    setReviews(reviewRes.data);
    const mine = user ? reviewRes.data.find((review) => review.userId === user.userId) : undefined;
    if (mine) {
      setReviewForm({ rating: mine.rating, comment: mine.comment || '' });
    }
  };

  useEffect(() => {
    load().catch((err) => setError(apiMessage(err)));
  }, [id, user?.userId]);

  const borrow = async () => {
    if (!book) return;
    setError('');
    setNotice('');
    try {
      await api.post('/loans/borrow', { bookId: book.id });
      setNotice('Borrowed successfully.');
      load();
    } catch (err) {
      setError(apiMessage(err));
    }
  };

  const submitReview = async (event: FormEvent) => {
    event.preventDefault();
    setError('');
    setNotice('');
    try {
      await api.put(`/books/${id}/reviews/me`, reviewForm);
      setNotice('Review saved.');
      load();
    } catch (err) {
      setError(apiMessage(err));
    }
  };

  const averageRating = reviews.length ? reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length : 0;

  if (!book) {
    return error ? <Alert severity="error">{error}</Alert> : <Typography>Loading...</Typography>;
  }

  return (
    <Paper className="section-panel">
      <Stack spacing={2}>
        {error && <Alert severity="error">{error}</Alert>}
        {notice && <Alert severity="success">{notice}</Alert>}
        <Stack direction={{ xs: 'column', md: 'row' }} justifyContent="space-between" spacing={2}>
          <Stack spacing={1}>
            <Typography variant="h3" fontWeight={900}>{book.title}</Typography>
            <Typography variant="h6" color="text.secondary">{book.author}</Typography>
          </Stack>
          <Chip label={`${book.availableCopies} copies available`} color={book.availableCopies > 0 ? 'success' : 'default'} />
        </Stack>
        <Typography><b>ISBN:</b> {book.isbn}</Typography>
        <Typography><b>Publisher:</b> {book.publisher || 'Not provided'}</Typography>
        <Typography><b>Year:</b> {book.yearPublished}</Typography>
        <Typography><b>Genre:</b> {book.genre || 'Not provided'}</Typography>
        <Typography className="details-summary">{book.summary || 'No external summary has been added.'}</Typography>
        {user && <Button sx={{ alignSelf: 'flex-start' }} disabled={book.availableCopies <= 0} onClick={borrow} variant="contained" startIcon={<LibraryAdd />}>Borrow book</Button>}
        <Stack spacing={1.5}>
          <Typography variant="h5" fontWeight={800}>Reviews</Typography>
          <Stack direction="row" spacing={1} alignItems="center">
            <Rating value={averageRating} precision={0.5} readOnly />
            <Typography color="text.secondary">{reviews.length ? `${averageRating.toFixed(1)} from ${reviews.length} review${reviews.length === 1 ? '' : 's'}` : 'No reviews yet'}</Typography>
          </Stack>
          {user && (
            <Paper className="review-form" component="form" onSubmit={submitReview}>
              <Stack spacing={1.5}>
                <Typography fontWeight={800}>Your review</Typography>
                <Rating value={reviewForm.rating} onChange={(_, value) => setReviewForm({ ...reviewForm, rating: value || 1 })} />
                <TextField label="Comment" value={reviewForm.comment} onChange={(e) => setReviewForm({ ...reviewForm, comment: e.target.value })} multiline minRows={2} />
                <Button type="submit" variant="contained" startIcon={<RateReview />} sx={{ alignSelf: 'flex-start' }}>Save review</Button>
              </Stack>
            </Paper>
          )}
          {reviews.map((review) => (
            <Paper className="review-card" key={review.id}>
              <Stack spacing={0.5}>
                <Stack direction="row" spacing={1} alignItems="center" justifyContent="space-between">
                  <Typography fontWeight={800}>{review.username}</Typography>
                  <Typography variant="body2" color="text.secondary">{review.reviewDate}</Typography>
                </Stack>
                <Rating value={review.rating} readOnly size="small" />
                {review.comment && <Typography>{review.comment}</Typography>}
              </Stack>
            </Paper>
          ))}
        </Stack>
      </Stack>
    </Paper>
  );
}
