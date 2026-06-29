package com.example.library.dto;

public record BookResponse(
        Long id,
        String isbn,
        String title,
        String author,
        String publisher,
        Integer yearPublished,
        Integer availableCopies,
        String genre,
        String summary,
        String coverImageUrl
) {}
