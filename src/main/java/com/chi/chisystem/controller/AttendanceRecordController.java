package com.chi.chisystem.controller;

import com.chi.chisystem.entity.AttendanceRecord;
import com.chi.chisystem.service.AttendanceRecordService;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/attendance")
@CrossOrigin(origins = "*")
public class AttendanceRecordController {

    private final AttendanceRecordService service;

    public AttendanceRecordController(AttendanceRecordService service) {
        this.service = service;
    }

    @GetMapping
    public List<AttendanceRecord> getAll() {
        return service.getAll();
    }

    @GetMapping("/{id}")
    public AttendanceRecord getById(@PathVariable Integer id) {
        return service.getById(id);
    }

    @PostMapping
    public AttendanceRecord create(@RequestBody AttendanceRecord record) {
        return service.save(record);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Integer id) {
        service.delete(id);
    }
}