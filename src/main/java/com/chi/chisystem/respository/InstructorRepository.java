package com.chi.chisystem.repository;

import com.chi.chisystem.entity.Instructor;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface InstructorRepository extends JpaRepository<Instructor, Integer> {
    Optional<Instructor> findByUserUserId(Integer userId);
}