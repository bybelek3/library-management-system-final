export type Role = 'READER' | 'LIBRARIAN';

export interface AuthResponse {
  token: string;
  userId: number;
  username: string;
  fullName: string;
  role: Role;
}

export interface Book {
  id: number;
  isbn: string;
  title: string;
  author: string;
  publisher?: string;
  yearPublished: number;
  availableCopies: number;
  genre?: string;
  summary?: string;
  coverImageUrl?: string;
}

export interface Loan {
  id: number;
  bookId: number;
  bookTitle: string;
  bookIsbn: string;
  userId: number;
  username: string;
  loanDate: string;
  dueDate: string;
  returnDate?: string;
  status: 'ACTIVE' | 'RETURNED';
}

export interface User {
  id: number;
  username: string;
  email: string;
  fullName: string;
  role: Role;
}

export interface Review {
  id: number;
  bookId: number;
  userId: number;
  username: string;
  rating: number;
  comment?: string;
  reviewDate: string;
}

export interface ExternalBook {
  isbn: string;
  title: string;
  author: string;
  publisher?: string;
  yearPublished?: number;
  summary?: string;
  coverImageUrl?: string;
}

export interface ApiError {
  message?: string;
  fieldErrors?: Record<string, string>;
}
