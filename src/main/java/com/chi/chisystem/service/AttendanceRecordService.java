package com.chi.chisystem.service;

import com.chi.chisystem.entity.AttendanceRecord;
import com.chi.chisystem.repository.AttendanceRecordRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class AttendanceRecordService {

    private final AttendanceRecordRepository repository;

    public AttendanceRecordService(AttendanceRecordRepository repository) {
        this.repository = repository;
    }

    public List<AttendanceRecord> getAll() {
        return repository.findAll();
    }

    public AttendanceRecord getById(Integer id) {
        return repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Attendance record not found"));
    }

    public AttendanceRecord save(AttendanceRecord record) {
        return repository.save(record);
    }

    public void delete(Integer id) {
        repository.deleteById(id);
    }
}