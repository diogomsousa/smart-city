package com.evcharging.evcharging_backend.controller;

import com.evcharging.evcharging_backend.model.Battery;
import com.evcharging.evcharging_backend.model.ChargingStation;
import com.evcharging.evcharging_backend.repository.BatteryRepository;
import com.evcharging.evcharging_backend.repository.ChargingStationRepository;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.context.config.ConfigDataResourceNotFoundException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin
public class BatteryController {

    @Autowired
    private BatteryRepository batteryRepository;

    @GetMapping("/battery/{id}")
    public ResponseEntity<Battery> getBattery(@PathVariable("id") Long batteryId) {
        Battery battery = batteryRepository.findById(batteryId)
                .orElseThrow(() -> new RuntimeException("Battery not found with id: " + batteryId));

        return new ResponseEntity<>(battery, HttpStatus.OK);
    }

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

    @PutMapping("/battery/{id}")
    public ResponseEntity<Battery> updateBattery(@PathVariable long id, @RequestBody Battery batteryDetails){
        Battery updateBattery = batteryRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Battery doesn't exist with id: " + id));

        BeanUtils.copyProperties(batteryDetails, updateBattery, "id");

        return ResponseEntity.ok(batteryRepository.save(updateBattery));
    }
}
