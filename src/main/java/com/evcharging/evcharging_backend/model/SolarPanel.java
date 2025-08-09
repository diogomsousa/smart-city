package com.evcharging.evcharging_backend.model;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
@Table(name="solar_panel")
public class SolarPanel {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String modelNumber;
    private Double generationCapacity;
    private Double azimuth;
    private Double minVoltage;
    private Double maxVoltage;
    private Double minPowerRange;
    private Double maxPowerRange;
    private Double conversionEfficiency;
    private boolean status;
    private Double longitude;
    private Double latitude;

}
