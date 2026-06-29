import { Chip, Paper, Stack, Typography } from '@mui/material';

const items = [
  'Spring Boot 3 backend with Maven, JPA, Validation, Security, JWT, and Swagger.',
  'Public registration always creates READER accounts; librarian accounts require seed data or librarian endpoint.',
  'JWT contains user id, username, and role; passwords are BCrypt hashed and never returned.',
  'Readers borrow with the authenticated SecurityContext user and see only /api/loans/me.',
  'Librarians add, edit, delete books, manage users, view all active loans, and process returns.',
  'ISBN validation, non-negative copies, duplicate username/email/ISBN conflicts, and JSON error responses.',
  'React TypeScript frontend uses Axios with Authorization: Bearer TOKEN and no mock data.',
  'Dark/light mode, protected routes, role-based navigation, catalog search, loan status badges, and responsive layout.'
];

export default function AboutPage() {
  return (
    <Paper className="section-panel">
      <Stack spacing={2}>
        <Typography variant="h4" fontWeight={900}>Project report checklist</Typography>
        <Typography color="text.secondary">Summary for the grading criteria and uploaded files section.</Typography>
        <Stack spacing={1}>
          {items.map((item) => <Chip key={item} className="check-chip" color="primary" variant="outlined" label={item} />)}
        </Stack>
        <Typography><b>Swagger:</b> http://localhost:8080/swagger-ui.html</Typography>
        <Typography><b>Test users:</b> librarian / librarian123, reader / reader123</Typography>
      </Stack>
    </Paper>
  );
}
