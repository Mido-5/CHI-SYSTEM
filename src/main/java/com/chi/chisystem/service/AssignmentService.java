package com.chi.chisystem.service;

import com.chi.chisystem.entity.Assignment;
import com.chi.chisystem.repository.AssignmentRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class AssignmentService {

    private final AssignmentRepository repository;

    public AssignmentService(AssignmentRepository repository) {
        this.repository = repository;
    }

    public List<Assignment> getAll() {
        return repository.findAll();
    }

    public Assignment getById(Integer id) {
        return repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Assignment not found"));
    }

    public Assignment save(Assignment assignment) {
        return repository.save(assignment);
    }

    public void delete(Integer id) {
        repository.deleteById(id);
    }
}