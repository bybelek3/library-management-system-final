package com.example.library.dto;

import com.example.library.validation.ValidIsbn;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public record BookRequest(
        @NotBlank @ValidIsbn String isbn,
        @NotBlank String title,
        @NotBlank String author,
        String publisher,
        @NotNull @Min(1000) @Max(2100) Integer yearPublished,
        @NotNull @Min(0) Integer availableCopies,
        String genre,
        String summary,
        String coverImageUrl
) {}
