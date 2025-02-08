package com.evcharging.evcharging_backend.controller;

import com.evcharging.evcharging_backend.model.Battery;
import com.evcharging.evcharging_backend.model.ChargingStation;
import com.evcharging.evcharging_backend.repository.BatteryRepository;
import com.evcharging.evcharging_backend.repository.ChargingStationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin
public class BatteryController {

    @Autowired
    private BatteryRepository batteryRepository;

    @PostMapping("/battery")
    Battery newBattery(@RequestBody Battery newBattery){
        return batteryRepository.save(newBattery);
    }

    @GetMapping("/batteries")
    List<Battery> batteryList(){
        return batteryRepository.findAll();
    }

    @DeleteMapping("/battery/{id}")
    public ResponseEntity<Void> deleteBattery(@PathVariable Long id) {
        if (batteryRepository.existsById(id)) {
            batteryRepository.deleteById(id);
            return ResponseEntity.noContent().build(); // 204 No Content
        } else {
            return ResponseEntity.notFound().build();  // 404 Not Found
        }
    }
}
