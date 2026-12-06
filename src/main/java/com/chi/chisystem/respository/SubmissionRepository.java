package com.chi.chisystem.repository;

import com.chi.chisystem.entity.Submission;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface SubmissionRepository extends JpaRepository<Submission, Integer> {
    List<Submission> findByStudentStudentId(Integer studentId);
    List<Submission> findByAssignmentAssignmentId(Integer assignmentId);
}