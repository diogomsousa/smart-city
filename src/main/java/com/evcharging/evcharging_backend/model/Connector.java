package com.evcharging.evcharging_backend.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.Data;

import java.util.Date;

@Data
@Entity
@Table(name = "connectors")
public class Connector {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    private String physicalReference;
    private String supplierName;
    private String connectorType;
    private String accessibilityType;
    private int maxPowerLevel;
    private boolean fixedCable;
    private boolean reservable;
    private boolean open24x7;
    private String state;

    private Date startTime;

    private Date endTime;

    @ManyToOne
    @JoinColumn(name = "charging_station_id", nullable = false)
    @JsonIgnore
    private ChargingStation charging_station;

    private float price;

    private int unit;
}
