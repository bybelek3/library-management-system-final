package com.example.library.service;

import com.example.library.dto.BorrowRequest;
import com.example.library.dto.LoanResponse;
import com.example.library.exception.ApiException;
import com.example.library.model.Book;
import com.example.library.model.Loan;
import com.example.library.model.LoanStatus;
import com.example.library.model.Role;
import com.example.library.model.User;
import com.example.library.repository.LoanRepository;
import com.example.library.repository.UserRepository;
import com.example.library.security.LibraryUserDetails;
import java.time.LocalDate;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class LoanService {
    private final LoanRepository loanRepository;
    private final BookService bookService;
    private final UserRepository userRepository;

    public LoanService(LoanRepository loanRepository, BookService bookService, UserRepository userRepository) {
        this.loanRepository = loanRepository;
        this.bookService = bookService;
        this.userRepository = userRepository;
    }

    @Transactional
    public LoanResponse borrow(BorrowRequest request, Authentication authentication) {
        LibraryUserDetails principal = (LibraryUserDetails) authentication.getPrincipal();
        User borrower = principal.getUser();
        if (request.userId() != null) {
            if (borrower.getRole() != Role.LIBRARIAN) {
                throw new ApiException(HttpStatus.FORBIDDEN, "Only librarians can borrow for another reader");
            }
            borrower = userRepository.findById(request.userId()).orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "User not found"));
        }
        Book book = bookService.find(request.bookId());
        if (book.getAvailableCopies() <= 0) {
            throw new ApiException(HttpStatus.CONFLICT, "No copies available");
        }
        book.setAvailableCopies(book.getAvailableCopies() - 1);
        LocalDate today = LocalDate.now();
        Loan loan = new Loan();
        loan.setBook(book);
        loan.setUser(borrower);
        loan.setLoanDate(today);
        loan.setDueDate(today.plusDays(14));
        loan.setStatus(LoanStatus.ACTIVE);
        return Mapper.loan(loanRepository.save(loan));
    }

    @Transactional(readOnly = true)
    public List<LoanResponse> mine(Authentication authentication) {
        LibraryUserDetails principal = (LibraryUserDetails) authentication.getPrincipal();
        return loanRepository.findByUserIdOrderByLoanDateDesc(principal.getId()).stream().map(Mapper::loan).toList();
    }

    @Transactional(readOnly = true)
    public List<LoanResponse> all() {
        return loanRepository.findAll().stream().map(Mapper::loan).toList();
    }

    @Transactional(readOnly = true)
    public List<LoanResponse> active() {
        return loanRepository.findByStatusOrderByDueDateAsc(LoanStatus.ACTIVE).stream().map(Mapper::loan).toList();
    }

    @Transactional
    public LoanResponse processReturn(Long id) {
        Loan loan = loanRepository.findById(id).orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Loan not found"));
        if (loan.getStatus() == LoanStatus.RETURNED) {
            throw new ApiException(HttpStatus.CONFLICT, "Loan has already been returned");
        }
        loan.setStatus(LoanStatus.RETURNED);
        loan.setReturnDate(LocalDate.now());
        loan.getBook().setAvailableCopies(loan.getBook().getAvailableCopies() + 1);
        return Mapper.loan(loan);
    }
}
