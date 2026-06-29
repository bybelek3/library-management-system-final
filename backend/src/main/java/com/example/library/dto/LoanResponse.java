package com.example.library.dto;

import com.example.library.model.LoanStatus;
import java.time.LocalDate;

public record LoanResponse(
        Long id,
        Long bookId,
        String bookTitle,
        String bookIsbn,
        Long userId,
        String username,
        LocalDate loanDate,
        LocalDate dueDate,
        LocalDate returnDate,
        LoanStatus status
) {}
