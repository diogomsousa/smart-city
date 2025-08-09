package com.evcharging.evcharging_backend.model;
import jakarta.persistence.*;
import jakarta.persistence.Entity;
import lombok.Data;

@Entity
@Data
@Table (name="vehicle")
public class Vehicle {


    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String registration;
    private String brand;
    private String model;
    private String portLocation;
    private String batteryCapacity;
    private String thermalSystem;
    private String connectorType;
    private String chargingBehavior;
    private Double longitude;
    private Double latitude;
    private boolean status;
}
