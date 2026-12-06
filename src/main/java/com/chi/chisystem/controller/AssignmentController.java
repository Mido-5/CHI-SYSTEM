package com.chi.chisystem.controller;

import com.chi.chisystem.entity.Assignment;
import com.chi.chisystem.service.AssignmentService;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/assignments")
@CrossOrigin(origins = "*")
public class AssignmentController {

    private final AssignmentService service;

    public AssignmentController(AssignmentService service) {
        this.service = service;
    }

    @GetMapping
    public List<Assignment> getAll() {
        return service.getAll();
    }

    @GetMapping("/{id}")
    public Assignment getById(@PathVariable Integer id) {
        return service.getById(id);
    }

    @PostMapping
    public Assignment create(@RequestBody Assignment assignment) {
        return service.save(assignment);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Integer id) {
        service.delete(id);
    }
}