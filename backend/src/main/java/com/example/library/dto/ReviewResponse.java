package com.example.library.dto;

import java.time.LocalDate;

public record ReviewResponse(
        Long id,
        Long bookId,
        Long userId,
        String username,
        int rating,
        String comment,
        LocalDate reviewDate
) {}
