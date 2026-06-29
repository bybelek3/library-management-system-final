package com.example.library.dto;

import com.example.library.model.Role;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record UserRequest(
        @NotBlank String username,
        @NotBlank @Size(min = 6) String password,
        @NotBlank @Email String email,
        @NotBlank String fullName,
        @NotNull Role role
) {}
