package com.chi.chisystem.service;

import com.chi.chisystem.entity.Grade;
import com.chi.chisystem.repository.GradeRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class GradeService {

    private final GradeRepository repository;

    public GradeService(GradeRepository repository) {
        this.repository = repository;
    }

    public List<Grade> getAll() {
        return repository.findAll();
    }

    public Grade getById(Integer id) {
        return repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Grade not found"));
    }

    public Grade save(Grade grade) {
        return repository.save(grade);
    }

    public void delete(Integer id) {
        repository.deleteById(id);
    }
}