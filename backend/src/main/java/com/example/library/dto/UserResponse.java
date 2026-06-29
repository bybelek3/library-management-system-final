package com.example.library.dto;

import com.example.library.model.Role;

public record UserResponse(Long id, String username, String email, String fullName, Role role) {}
