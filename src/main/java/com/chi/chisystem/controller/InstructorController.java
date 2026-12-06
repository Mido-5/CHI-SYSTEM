package com.chi.chisystem.controller;

import com.chi.chisystem.entity.Instructor;
import com.chi.chisystem.repository.InstructorRepository;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/instructors")
@CrossOrigin(origins = "*")
public class InstructorController {

    private final InstructorRepository repository;

    public InstructorController(InstructorRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public List<Instructor> getAll() {
        return repository.findAll();
    }

    @PostMapping
    public Instructor create(@RequestBody Instructor instructor) {
        return repository.save(instructor);
    }

    @GetMapping("/{id}")
    public Instructor getById(@PathVariable Integer id) {
        return repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Instructor not found"));
    }
}