package com.evcharging.evcharging_backend.controller;

import com.evcharging.evcharging_backend.model.SolarPanel;
import com.evcharging.evcharging_backend.repository.SolarPanelRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin
public class SolarPanelController {

    @Autowired
    private SolarPanelRepository solarPanelRepository;

    @PostMapping("/solarPanel")
    SolarPanel newSolarPanel(@RequestBody SolarPanel newSolarPanel){
        return solarPanelRepository.save(newSolarPanel);
    }

    @GetMapping("/solarPanels")
    List<SolarPanel> SolarPanelList(){
        return solarPanelRepository.findAll();
    }

    @DeleteMapping("/solarPanel/{id}")
    public ResponseEntity<Void> deleteSolarPanel(@PathVariable Long id) {
        if (solarPanelRepository.existsById(id)) {
            solarPanelRepository.deleteById(id);
            return ResponseEntity.noContent().build(); // 204 No Content
        } else {
            return ResponseEntity.notFound().build();  // 404 Not Found
        }
    }
}
