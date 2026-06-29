package com.example.library.service;

import com.example.library.dto.BookResponse;
import com.example.library.dto.LoanResponse;
import com.example.library.dto.ReviewResponse;
import com.example.library.dto.UserResponse;
import com.example.library.model.Book;
import com.example.library.model.Loan;
import com.example.library.model.Review;
import com.example.library.model.User;

public final class Mapper {
    private Mapper() {}

    public static UserResponse user(User user) {
        return new UserResponse(user.getId(), user.getUsername(), user.getEmail(), user.getFullName(), user.getRole());
    }

    public static BookResponse book(Book book) {
        return new BookResponse(book.getId(), book.getIsbn(), book.getTitle(), book.getAuthor(), book.getPublisher(),
                book.getYearPublished(), book.getAvailableCopies(), book.getGenre(), book.getSummary(), book.getCoverImageUrl());
    }

    public static LoanResponse loan(Loan loan) {
        return new LoanResponse(loan.getId(), loan.getBook().getId(), loan.getBook().getTitle(), loan.getBook().getIsbn(),
                loan.getUser().getId(), loan.getUser().getUsername(), loan.getLoanDate(), loan.getDueDate(), loan.getReturnDate(), loan.getStatus());
    }

    public static ReviewResponse review(Review review) {
        return new ReviewResponse(review.getId(), review.getBook().getId(), review.getUser().getId(), review.getUser().getUsername(),
                review.getRating(), review.getComment(), review.getReviewDate());
    }
}
