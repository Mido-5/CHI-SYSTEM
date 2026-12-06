package com.chi.chisystem.service;

import com.chi.chisystem.entity.Enrollment;
import com.chi.chisystem.repository.EnrollmentRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class EnrollmentService {

    private final EnrollmentRepository repository;

    public EnrollmentService(EnrollmentRepository repository) {
        this.repository = repository;
    }

    public List<Enrollment> getAll() {
        return repository.findAll();
    }

    public Enrollment getById(Integer id) {
        return repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Enrollment not found"));
    }

    public Enrollment save(Enrollment enrollment) {
        return repository.save(enrollment);
    }

    public void delete(Integer id) {
        repository.deleteById(id);
    }
}