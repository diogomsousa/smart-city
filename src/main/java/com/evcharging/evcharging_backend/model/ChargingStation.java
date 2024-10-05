package com.evcharging.evcharging_backend.model;

import jakarta.persistence.*;
import lombok.Data;

import java.util.List;

@Entity
@Data
@Table(name = "charging-stations")
public class ChargingStation {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String name;
    private String brand;
    private double latitude;
    private double longitude;
    private String timeZone;
    private String lastUpdateTimestamp;

    private Address address;

    @OneToMany(mappedBy = "chargingStation", cascade = CascadeType.ALL)
    private List<Connector> connectors;
}