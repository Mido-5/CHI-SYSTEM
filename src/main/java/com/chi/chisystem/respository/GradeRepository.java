package com.chi.chisystem.repository;

import com.chi.chisystem.entity.Grade;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface GradeRepository extends JpaRepository<Grade, Integer> {
    List<Grade> findByStudentStudentId(Integer studentId);
    List<Grade> findByCourseCourseId(Integer courseId);
}