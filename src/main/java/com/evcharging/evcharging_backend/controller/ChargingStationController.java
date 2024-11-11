package com.evcharging.evcharging_backend.controller;

import com.evcharging.evcharging_backend.model.ChargingStation;
import com.evcharging.evcharging_backend.repository.ChargingStationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin
public class ChargingStationController {

    @Autowired
    private ChargingStationRepository chargingStationRepository;

    @PostMapping("/charging_station")
    ChargingStation newChargingStation(@RequestBody ChargingStation newChargingStation){
        return chargingStationRepository.save(newChargingStation);
    }

    @GetMapping("/stations")
    List<ChargingStation> chargingStationList(){
        return chargingStationRepository.findAll();
    }

    @DeleteMapping("/charging_station/{id}")
    public ResponseEntity<Void> deleteChargingStation(@PathVariable Long id) {
        if (chargingStationRepository.existsById(id)) {
            chargingStationRepository.deleteById(id);
            return ResponseEntity.noContent().build(); // 204 No Content
        } else {
            return ResponseEntity.notFound().build();  // 404 Not Found
        }
    }
}
