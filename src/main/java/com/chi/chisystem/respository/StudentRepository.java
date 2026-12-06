package com.chi.chisystem.repository;

import com.chi.chisystem.entity.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface StudentRepository extends JpaRepository<Student, Integer> {

    Optional<Student> findByStudentNumber(String studentNumber);

    Optional<Student> findByUserUserId(Integer userId);

    boolean existsByStudentNumber(String studentNumber);
}