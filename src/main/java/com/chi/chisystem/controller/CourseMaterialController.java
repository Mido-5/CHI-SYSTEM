package com.chi.chisystem.controller;

import com.chi.chisystem.entity.CourseMaterial;
import com.chi.chisystem.repository.CourseMaterialRepository;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/materials")
@CrossOrigin(origins = "*")
public class CourseMaterialController {

    private final CourseMaterialRepository repository;

    public CourseMaterialController(CourseMaterialRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public List<CourseMaterial> getAll() {
        return repository.findAll();
    }

    @PostMapping
    public CourseMaterial create(@RequestBody CourseMaterial material) {
        return repository.save(material);
    }

    @GetMapping("/{id}")
    public CourseMaterial getById(@PathVariable Integer id) {
        return repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Material not found"));
    }
}