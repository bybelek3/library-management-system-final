package com.example.library.dto;

public record ExternalBookResponse(
        String isbn,
        String title,
        String author,
        String publisher,
        Integer yearPublished,
        String summary,
        String coverImageUrl
) {}
