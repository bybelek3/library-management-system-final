package com.example.library.controller;

import com.example.library.dto.BorrowRequest;
import com.example.library.dto.LoanResponse;
import com.example.library.service.LoanService;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/loans")
public class LoanController {
    private final LoanService loanService;

    public LoanController(LoanService loanService) {
        this.loanService = loanService;
    }

    @PostMapping("/borrow")
    @PreAuthorize("hasAnyRole('READER','LIBRARIAN')")
    public LoanResponse borrow(@Valid @RequestBody BorrowRequest request, Authentication authentication) {
        return loanService.borrow(request, authentication);
    }

    @GetMapping("/me")
    public List<LoanResponse> mine(Authentication authentication) {
        return loanService.mine(authentication);
    }

    @GetMapping
    @PreAuthorize("hasRole('LIBRARIAN')")
    public List<LoanResponse> all() {
        return loanService.all();
    }

    @GetMapping("/active")
    @PreAuthorize("hasRole('LIBRARIAN')")
    public List<LoanResponse> active() {
        return loanService.active();
    }

    @PutMapping("/{id}/return")
    @PreAuthorize("hasRole('LIBRARIAN')")
    public LoanResponse processReturn(@PathVariable Long id) {
        return loanService.processReturn(id);
    }
}
