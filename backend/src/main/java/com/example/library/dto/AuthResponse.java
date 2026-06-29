package com.example.library.dto;

import com.example.library.model.Role;

public record AuthResponse(String token, Long userId, String username, String fullName, Role role) {}
