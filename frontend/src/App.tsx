import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import BookCatalog from './pages/BookCatalog';
import BookDetails from './pages/BookDetails';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import MyLoansPage from './pages/MyLoansPage';
import LibrarianDashboard from './pages/LibrarianDashboard';
import DashboardPage from './pages/DashboardPage';
import AboutPage from './pages/AboutPage';

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/books" element={<BookCatalog />} />
        <Route path="/books/:id" element={<BookDetails />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/loans" element={<ProtectedRoute><MyLoansPage /></ProtectedRoute>} />
        <Route path="/librarian" element={<ProtectedRoute role="LIBRARIAN"><LibrarianDashboard /></ProtectedRoute>} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  );
}
