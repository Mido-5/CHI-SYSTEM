package com.chi.chisystem.service;

import com.chi.chisystem.entity.Course;
import com.chi.chisystem.repository.CourseRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class CourseService {

    private final CourseRepository repository;

    public CourseService(CourseRepository repository) {
        this.repository = repository;
    }

    public List<Course> getAll() {
        return repository.findAll();
    }

    public Course getById(Integer id) {
        return repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Course not found"));
    }

    public Course save(Course course) {
        return repository.save(course);
    }

    public void delete(Integer id) {
        repository.deleteById(id);
    }
}