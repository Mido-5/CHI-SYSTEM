package com.chi.chisystem.auth;

import com.chi.chisystem.dto.*;
import com.chi.chisystem.entity.User;
import com.chi.chisystem.entity.Student;
import com.chi.chisystem.repository.UserRepository;
import com.chi.chisystem.repository.StudentRepository;
import org.springframework.stereotype.Service;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final StudentRepository studentRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthValidator validator;
    private final AuthMapper mapper;

    public AuthService(
            UserRepository userRepository,
            StudentRepository studentRepository,
            PasswordEncoder passwordEncoder,
            AuthValidator validator,
            AuthMapper mapper) {

        this.userRepository = userRepository;
        this.studentRepository = studentRepository;
        this.passwordEncoder = passwordEncoder;
        this.validator = validator;
        this.mapper = mapper;
    }

    public AuthResponse login(LoginRequest request) {

        validator.validateLogin(request);

        User user = userRepository
                .findByUsername(request.getUsername())
                .orElse(null);

        if (user == null ||
                !passwordEncoder.matches(
                        request.getPassword(),
                        user.getPasswordHash())) {

            return new AuthResponse(
                    false,
                    AuthConstants.INVALID_CREDENTIALS,
                    null, null, null
            );
        }

        return mapper.toResponse(user, AuthConstants.LOGIN_SUCCESS);
    }

    @Transactional
    public AuthResponse register(RegisterRequest request) {

        validator.validateRegister(request);

        if (userRepository.existsByUsername(request.getUsername())) {
            throw new RuntimeException(AuthConstants.USERNAME_EXISTS);
        }

        if (request.getEmail() != null &&
                userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException(AuthConstants.EMAIL_EXISTS);
        }

        User user = new User();
        user.setUsername(request.getUsername());
        user.setPasswordHash(passwordEncoder.encode(request.getPassword()));
        user.setEmail(request.getEmail());
        user.setRole(User.Role.student);

        user = userRepository.save(user);

        Student student = new Student();
        student.setUser(user);
        student.setFullName(request.getFullName());
        student.setStudentNumber(request.getStudentNumber());
        student.setDepartment(request.getDepartment());
        student.setAcademicYear(request.getAcademicYear());

        studentRepository.save(student);

        return mapper.toResponse(user, AuthConstants.REGISTER_SUCCESS);
    }
}