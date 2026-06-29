package com.example.library.controller;

import com.example.library.dto.ReviewRequest;
import com.example.library.dto.ReviewResponse;
import com.example.library.service.ReviewService;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/books/{bookId}/reviews")
public class ReviewController {
    private final ReviewService reviewService;

    public ReviewController(ReviewService reviewService) {
        this.reviewService = reviewService;
    }

    @GetMapping
    public List<ReviewResponse> forBook(@PathVariable Long bookId) {
        return reviewService.forBook(bookId);
    }

    @PutMapping("/me")
    @PreAuthorize("hasAnyRole('READER','LIBRARIAN')")
    public ReviewResponse upsert(@PathVariable Long bookId, @Valid @RequestBody ReviewRequest request, Authentication authentication) {
        return reviewService.upsert(bookId, request, authentication);
    }
}
