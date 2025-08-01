package com.example.formbuilder.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.formbuilder.model.UserResponse;

public interface UserResponseRepository extends JpaRepository<UserResponse, Long> {}
