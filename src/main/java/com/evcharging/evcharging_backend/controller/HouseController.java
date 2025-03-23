package com.evcharging.evcharging_backend.controller;

import com.evcharging.evcharging_backend.model.Battery;
import com.evcharging.evcharging_backend.model.House;
import com.evcharging.evcharging_backend.repository.HouseRepository;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin
public class HouseController {

    @Autowired
    private HouseRepository houseRepository;

    @GetMapping("/house/{id}")
    public ResponseEntity<House> getHouse(@PathVariable("id") Long houseId) {
        House house = houseRepository.findById(houseId)
                .orElseThrow(() -> new RuntimeException("House not found with id: " + houseId));

        return new ResponseEntity<>(house, HttpStatus.OK);
    }

    @PostMapping("/house")
    House newHouse(@RequestBody House newHouse){
        return houseRepository.save(newHouse);
    }

    @GetMapping("/houses")
    List<House> houseList(){
        return houseRepository.findAll();
    }


    @DeleteMapping("/house/{id}")
    public ResponseEntity<Void> deleteHouse(@PathVariable Long id) {
        if (houseRepository.existsById(id)) {
            houseRepository.deleteById(id);
            return ResponseEntity.noContent().build(); // 204 No Content
        } else {
            return ResponseEntity.notFound().build();  // 404 Not Found
        }
    }

    @PutMapping("/house/{id}")
    public ResponseEntity<House> updateHouse(@PathVariable long id, @RequestBody House houseDetails){
        House updateHouse = houseRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("House doesn't exist with id: " + id));

        BeanUtils.copyProperties(houseDetails, updateHouse);

        return ResponseEntity.ok(houseRepository.save(updateHouse));
    }
}
