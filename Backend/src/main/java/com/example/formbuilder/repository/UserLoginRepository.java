package com.example.formbuilder.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.formbuilder.model.User;

public interface UserLoginRepository extends JpaRepository<User, Long> {
    Optional<User> findByEmail(String email);
}
