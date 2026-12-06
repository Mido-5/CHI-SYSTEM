package com.chi.chisystem.controller;

import com.chi.chisystem.entity.Grade;
import com.chi.chisystem.service.GradeService;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/grades")
@CrossOrigin(origins = "*")
public class GradeController {

    private final GradeService service;

    public GradeController(GradeService service) {
        this.service = service;
    }

    @GetMapping
    public List<Grade> getAll() {
        return service.getAll();
    }

    @GetMapping("/{id}")
    public Grade getById(@PathVariable Integer id) {
        return service.getById(id);
    }

    @PostMapping
    public Grade create(@RequestBody Grade grade) {
        return service.save(grade);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Integer id) {
        service.delete(id);
    }
}