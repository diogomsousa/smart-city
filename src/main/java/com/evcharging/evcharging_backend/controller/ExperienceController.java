package com.evcharging.evcharging_backend.controller;

import com.evcharging.evcharging_backend.model.Experience;
import com.evcharging.evcharging_backend.repository.ExperienceRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin
public class ExperienceController {

    @Autowired
    private ExperienceRepository experienceRepository;

    @PostMapping("/experience")
    public Experience createExperience(@RequestBody Experience experience){
        return experienceRepository.save(experience);
    }

    @GetMapping("/experiences")
    public List<Experience> experienceList(){
        return experienceRepository.findAll();
    }

    @DeleteMapping("/experience/{id}")
    public ResponseEntity<Void> deleteExperience(@PathVariable Long id) {
        if (experienceRepository.existsById(id)) {
            experienceRepository.deleteById(id);
            return ResponseEntity.noContent().build(); // 204 No Content
        } else {
            return ResponseEntity.notFound().build();  // 404 Not Found
        }
    }
}
