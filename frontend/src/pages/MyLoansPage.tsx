import { Alert, Chip, Paper, Stack, Table, TableBody, TableCell, TableHead, TableRow, Typography } from '@mui/material';
import { useEffect, useState } from 'react';
import { api, apiMessage } from '../api/client';
import { Loan } from '../types';

export default function MyLoansPage() {
  const [loans, setLoans] = useState<Loan[]>([]);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get<Loan[]>('/loans/me')
      .then(({ data }) => setLoans(data))
      .catch((err) => setError(apiMessage(err)));
  }, []);

  return (
    <Stack spacing={2}>
      <Typography variant="h4" fontWeight={900}>My loans</Typography>
      {error && <Alert severity="error">{error}</Alert>}
      <Paper className="table-panel">
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Book</TableCell>
              <TableCell>Loan date</TableCell>
              <TableCell>Due date</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Returned</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loans.map((loan) => (
              <TableRow key={loan.id}>
                <TableCell>{loan.bookTitle}</TableCell>
                <TableCell>{loan.loanDate}</TableCell>
                <TableCell>{loan.dueDate}</TableCell>
                <TableCell><Chip size="small" label={loan.status} color={loan.status === 'ACTIVE' ? 'warning' : 'success'} /></TableCell>
                <TableCell>{loan.returnDate || '-'}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>
    </Stack>
  );
}
