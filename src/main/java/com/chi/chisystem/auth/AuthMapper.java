package com.chi.chisystem.auth;

import com.chi.chisystem.dto.AuthResponse;
import com.chi.chisystem.entity.User;
import org.springframework.stereotype.Component;

@Component
public class AuthMapper {

    public AuthResponse toResponse(User user, String message) {

        return new AuthResponse(
                true,
                message,
                user.getUserId(),
                user.getUsername(),
                user.getRole().name()
        );
    }
}