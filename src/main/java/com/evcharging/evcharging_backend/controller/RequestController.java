package com.evcharging.evcharging_backend.controller;

import com.evcharging.evcharging_backend.model.Battery;
import com.evcharging.evcharging_backend.model.Request;
import com.evcharging.evcharging_backend.model.SolarPanel;
import com.evcharging.evcharging_backend.model.Vehicle;
import com.evcharging.evcharging_backend.repository.BatteryRepository;
import com.evcharging.evcharging_backend.repository.RequestRepository;
import com.evcharging.evcharging_backend.repository.SolarPanelRepository;
import com.evcharging.evcharging_backend.repository.VehicleRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin
public class RequestController {

    @Autowired
    private RequestRepository requestRepository;

    @Autowired
    private VehicleRepository vehicleRepository;

    @Autowired
    private BatteryRepository batteryRepository;



    @PostMapping("/request")
    public Request newRequest(@RequestBody Request newRequest) {
        if (newRequest.getVehicle() != null && newRequest.getVehicle().getId() != null) {
            Vehicle vehicle = vehicleRepository.findById(newRequest.getVehicle().getId())
                    .orElseThrow(() -> new RuntimeException("Vehicle not found"));
            newRequest.setVehicle(vehicle);
        }

        if (newRequest.getBattery() != null && newRequest.getBattery().getId() != null) {
            Battery battery = batteryRepository.findById(newRequest.getBattery().getId())
                    .orElseThrow(() -> new RuntimeException("Battery not found"));
            newRequest.setBattery(battery);
        }

        // Validate distance and requestType
        if (newRequest.getDistance() == null || newRequest.getEntityType() == null || newRequest.getRequestType() == null ) {
            throw new RuntimeException("Distance, Request Type and Entity Type are required");
        }

        return requestRepository.save(newRequest);
    }

    @GetMapping("/requests")
    List<Request> RequestList(){
        return requestRepository.findAll();
    }

    @DeleteMapping("/request/{id}")
    public ResponseEntity<Void> deleteRequest(@PathVariable Long id) {
        if (requestRepository.existsById(id)) {
            requestRepository.deleteById(id);
            return ResponseEntity.noContent().build(); // 204 No Content
        } else {
            return ResponseEntity.notFound().build();  // 404 Not Found
        }
    }
}
