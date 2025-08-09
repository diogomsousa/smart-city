package com.evcharging.evcharging_backend.model;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
@Table(name = "battery")
public class Battery {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String modelNumber;
    private Double storageCapacity;
    private Double stateOfCharge;
    private Double minVoltage;
    private Double maxVoltage;
    private Double minPowerRange;
    private Double maxPowerRange;
    private boolean status;
    private Double longitude;
    private Double latitude;
}
