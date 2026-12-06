package com.chi.chisystem.repository;

import com.chi.chisystem.entity.Assignment;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface AssignmentRepository extends JpaRepository<Assignment, Integer> {
    List<Assignment> findByCourseCourseId(Integer courseId);
}