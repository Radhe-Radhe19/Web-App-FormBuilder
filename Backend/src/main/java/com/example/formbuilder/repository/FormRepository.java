package com.example.formbuilder.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.formbuilder.model.Form;

public interface FormRepository extends JpaRepository<Form, Long> {
}