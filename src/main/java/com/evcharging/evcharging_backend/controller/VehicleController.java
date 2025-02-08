package com.evcharging.evcharging_backend.controller;


import com.evcharging.evcharging_backend.model.ChargingStation;
import com.evcharging.evcharging_backend.model.Vehicle;
import com.evcharging.evcharging_backend.repository.VehicleRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin
public class VehicleController {

    @Autowired
    private VehicleRepository vehicleRepository;

    @PostMapping("/vehicle")
    public Vehicle newVehicle(@RequestBody Vehicle newVehicle){
        return vehicleRepository.save(newVehicle);
    }

    @GetMapping("/vehicles")
    public List<Vehicle> vehiclesList(){
        return vehicleRepository.findAll();
    }

    @DeleteMapping("/vehicle/{id}")
    public ResponseEntity<Void> deleteVehicle(@PathVariable Long id){
        if(vehicleRepository.existsById(id)){
            vehicleRepository.deleteById(id);
            return ResponseEntity.noContent().build(); // 204 No Content
        } else {
            return ResponseEntity.notFound().build();  // 404 Not Found
        }
    }

}
