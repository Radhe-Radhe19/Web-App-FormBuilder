package com.example.formbuilder.controller;

import com.example.formbuilder.model.Form;
import com.example.formbuilder.repository.FormRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/forms")
@CrossOrigin(origins = "http://localhost:5173")
public class FormController {

    @Autowired
    private FormRepository formRepository;

    @GetMapping
    public List<Form> getAllForms() {
        return formRepository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Form> getFormById(@PathVariable Long id) {
        return formRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public Form createForm(@RequestBody Form form) {
        return formRepository.save(form);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Form> updateForm(@PathVariable Long id, @RequestBody Form updatedForm) {
        return formRepository.findById(id)
                .map(form -> {
                    form.setTitle(updatedForm.getTitle());
                    form.setFields(updatedForm.getFields());
                    return ResponseEntity.ok(formRepository.save(form));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteForm(@PathVariable Long id) {
        if (formRepository.existsById(id)) {
            formRepository.deleteById(id);
            return ResponseEntity.ok().build();
        }
        return ResponseEntity.notFound().build();
    }
}