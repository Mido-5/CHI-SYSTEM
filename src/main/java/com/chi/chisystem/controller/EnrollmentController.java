package com.chi.chisystem.controller;

import com.chi.chisystem.entity.Enrollment;
import com.chi.chisystem.service.EnrollmentService;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/enrollments")
@CrossOrigin(origins = "*")
public class EnrollmentController {

    private final EnrollmentService service;

    public EnrollmentController(EnrollmentService service) {
        this.service = service;
    }

    @GetMapping
    public List<Enrollment> getAll() {
        return service.getAll();
    }

    @GetMapping("/{id}")
    public Enrollment getById(@PathVariable Integer id) {
        return service.getById(id);
    }

    @PostMapping
    public Enrollment create(@RequestBody Enrollment enrollment) {
        return service.save(enrollment);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Integer id) {
        service.delete(id);
    }
}