package com.example.formbuilder.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.formbuilder.model.UserResponse;
import com.example.formbuilder.repository.UserResponseRepository;

@RestController
@RequestMapping("/api/responses")
@CrossOrigin(origins = "http://localhost:5173")
public class UserResponseController {

    @Autowired
    private UserResponseRepository userResponseRepository;

    @PostMapping
    public UserResponse submitResponse(@RequestBody UserResponse userResponse) {
        return userResponseRepository.save(userResponse);
    }
}
