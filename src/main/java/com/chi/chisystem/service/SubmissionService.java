package com.chi.chisystem.service;

import com.chi.chisystem.entity.Submission;
import com.chi.chisystem.repository.SubmissionRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class SubmissionService {

    private final SubmissionRepository repository;

    public SubmissionService(SubmissionRepository repository) {
        this.repository = repository;
    }

    public List<Submission> getAll() {
        return repository.findAll();
    }

    public Submission getById(Integer id) {
        return repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Submission not found"));
    }

    public Submission save(Submission submission) {
        return repository.save(submission);
    }

    public void delete(Integer id) {
        repository.deleteById(id);
    }
}