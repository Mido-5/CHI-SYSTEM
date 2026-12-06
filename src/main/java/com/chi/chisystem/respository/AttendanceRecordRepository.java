package com.chi.chisystem.repository;

import com.chi.chisystem.entity.AttendanceRecord;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface AttendanceRecordRepository extends JpaRepository<AttendanceRecord, Integer> {
    List<AttendanceRecord> findByStudentStudentId(Integer studentId);
    List<AttendanceRecord> findByCourseCourseId(Integer courseId);
}