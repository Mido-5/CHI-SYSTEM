package com.chi.chisystem.service;

import com.chi.chisystem.entity.Student;
import com.chi.chisystem.repository.StudentRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class StudentService {

    private final StudentRepository repository;

    public StudentService(StudentRepository repository) {
        this.repository = repository;
    }

    public List<Student> getAll() {
        return repository.findAll();
    }

    public Student getById(Integer id) {
        return repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Student not found"));
    }

    public Student save(Student student) {
        return repository.save(student);
    }

    public void delete(Integer id) {
        repository.deleteById(id);
    }
}