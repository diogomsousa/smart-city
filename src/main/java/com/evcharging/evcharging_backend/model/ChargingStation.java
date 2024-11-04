package com.evcharging.evcharging_backend.model;

import jakarta.persistence.*;
import lombok.Data;

import java.util.List;

@Entity
@Data
@Table(name = "charging_station")
public class ChargingStation {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String brand;
    private String timeZone;
    private String city;
//    private String lastUpdateTimestamp;
//    private double latitude;
//    private double longitude;

}