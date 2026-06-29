package com.example.library.service;

import com.example.library.dto.ReviewRequest;
import com.example.library.dto.ReviewResponse;
import com.example.library.model.Review;
import com.example.library.model.User;
import com.example.library.repository.ReviewRepository;
import com.example.library.security.LibraryUserDetails;
import java.time.LocalDate;
import java.util.List;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class ReviewService {
    private final ReviewRepository reviewRepository;
    private final BookService bookService;

    public ReviewService(ReviewRepository reviewRepository, BookService bookService) {
        this.reviewRepository = reviewRepository;
        this.bookService = bookService;
    }

    @Transactional(readOnly = true)
    public List<ReviewResponse> forBook(Long bookId) {
        return reviewRepository.findByBookIdOrderByReviewDateDescIdDesc(bookId).stream().map(Mapper::review).toList();
    }

    @Transactional
    public ReviewResponse upsert(Long bookId, ReviewRequest request, Authentication authentication) {
        User user = ((LibraryUserDetails) authentication.getPrincipal()).getUser();
        Review review = reviewRepository.findByBookIdAndUserId(bookId, user.getId()).orElseGet(() -> {
            Review created = new Review();
            created.setBook(bookService.find(bookId));
            created.setUser(user);
            return created;
        });
        review.setRating(request.rating());
        review.setComment(request.comment());
        review.setReviewDate(LocalDate.now());
        return Mapper.review(reviewRepository.save(review));
    }
}
