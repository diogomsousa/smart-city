package com.evcharging.evcharging_backend.controller;

import com.evcharging.evcharging_backend.model.*;
import com.evcharging.evcharging_backend.repository.*;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Date;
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

    @Autowired
    private ChargingStationRepository chargingStationRepository;

    @Autowired
    private HouseRepository houseRepository;

    @Autowired
    private SolarPanelRepository solarPanelRepository;

    @PostMapping("/request")
    public Request newRequest(@RequestBody Request request) {
        if (request.getRequestTime() == null) {
            request.setRequestTime(new Date());
        }

        return requestRepository.save(request);
    }

    @GetMapping("/requests")
    List<Request> RequestList(){
        return requestRepository.findAll();
    }


    @PutMapping("/request/{id}")
    public ResponseEntity<Request> updateRequest(@PathVariable long id, @RequestBody Request requestDetails){
        Request updateRequest = requestRepository.findById(id)
                .orElseThrow(()-> new RuntimeException("Request doesn't exist with id: " + id));

        BeanUtils.copyProperties(requestDetails, updateRequest);

        return ResponseEntity.ok(requestRepository.save(updateRequest));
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
