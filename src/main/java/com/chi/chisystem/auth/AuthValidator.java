package com.chi.chisystem.auth;

import com.chi.chisystem.dto.LoginRequest;
import com.chi.chisystem.dto.RegisterRequest;
import org.springframework.stereotype.Component;

@Component
public class AuthValidator {

    public void validateLogin(LoginRequest request) {

        if (request.getUsername() == null ||
                request.getUsername().isBlank()) {
            throw new RuntimeException("Username is required");
        }

        if (request.getPassword() == null ||
                request.getPassword().isBlank()) {
            throw new RuntimeException("Password is required");
        }
    }

    public void validateRegister(RegisterRequest request) {

        if (request.getUsername() == null ||
                request.getUsername().isBlank()) {
            throw new RuntimeException("Username is required");
        }

        if (request.getPassword() == null ||
                request.getPassword().length() < 8) {
            throw new RuntimeException("Password must be at least 8 characters");
        }

        if (request.getFullName() == null ||
                request.getFullName().isBlank()) {
            throw new RuntimeException("Full name is required");
        }

        if (request.getStudentNumber() == null ||
                request.getStudentNumber().isBlank()) {
            throw new RuntimeException("Student number is required");
        }
    }
}