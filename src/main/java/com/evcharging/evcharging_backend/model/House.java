package com.evcharging.evcharging_backend.model;


import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
@Table(name = "house")
public class House {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String connectorType;
    private boolean hasSolarPanel;
    private Double minChargingPower;
    private Double maxChargingPower;
    private Double currentSolarPanelEnergyProduction;
    private Double longitude;
    private Double latitude;
}
