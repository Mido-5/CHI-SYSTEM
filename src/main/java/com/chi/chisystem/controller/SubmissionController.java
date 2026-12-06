package com.chi.chisystem.controller;

import com.chi.chisystem.entity.Submission;
import com.chi.chisystem.service.SubmissionService;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/submissions")
@CrossOrigin(origins = "*")
public class SubmissionController {

    private final SubmissionService service;

    public SubmissionController(SubmissionService service) {
        this.service = service;
    }

    @GetMapping
    public List<Submission> getAll() {
        return service.getAll();
    }

    @GetMapping("/{id}")
    public Submission getById(@PathVariable Integer id) {
        return service.getById(id);
    }

    @PostMapping
    public Submission create(@RequestBody Submission submission) {
        return service.save(submission);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Integer id) {
        service.delete(id);
    }
}