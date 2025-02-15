package com.evcharging.evcharging_backend.controller;

import com.evcharging.evcharging_backend.model.ChargingStation;
import com.evcharging.evcharging_backend.model.SolarPanel;
import com.evcharging.evcharging_backend.repository.SolarPanelRepository;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin
public class SolarPanelController {

    @Autowired
    private SolarPanelRepository solarPanelRepository;

    @GetMapping("/solarPanel/{id}")
    public ResponseEntity<SolarPanel> getSolarPanel(@PathVariable("id") Long solarPanelId) {
        SolarPanel solarPanel = solarPanelRepository.findById(solarPanelId)
                .orElseThrow(() -> new RuntimeException("Solar Panel not found with id: " + solarPanelId));

        return new ResponseEntity<>(solarPanel, HttpStatus.OK);
    }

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

    @PutMapping("/solarPanel/{id}")
    public ResponseEntity<SolarPanel> updateSolarPanel(@PathVariable long id, @RequestBody SolarPanel solarPanelDetails){
        SolarPanel updateSolarPanel = solarPanelRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Solar Panel doesn't exist with id: " + id));

        BeanUtils.copyProperties(solarPanelDetails, updateSolarPanel, "id");

        return ResponseEntity.ok(solarPanelRepository.save(updateSolarPanel));
    }
}
