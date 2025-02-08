package com.evcharging.evcharging_backend.model;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
@Table(name = "charging_station")
public class ChargingStation {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String locationType;
    private String zipCode;
    private String city;
    private String chargingStandard;
    private int voltageSupported;
    private int energyDelivered;
    private Double minPowerRange;
    private Double maxPowerRange;
    private String connectorType;
    private String paymentModel;
    private Double longitude;
    private Double latitude;

}