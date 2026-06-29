package com.example.library.repository;

import com.example.library.model.Review;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ReviewRepository extends JpaRepository<Review, Long> {
    List<Review> findByBookIdOrderByReviewDateDescIdDesc(Long bookId);
    Optional<Review> findByBookIdAndUserId(Long bookId, Long userId);
}
