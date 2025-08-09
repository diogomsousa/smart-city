package com.evcharging.evcharging_backend.model;

import jakarta.persistence.*;
import lombok.Data;

import java.time.LocalDateTime;

@Entity
@Data
@Table(name = "experience")
public class Experience {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String experienceType;

    @ManyToOne
    @JoinColumn(name = "vehicle_id", nullable = true)
    private Vehicle vehicle;

    @ManyToOne
    @JoinColumn(name = "charging_station_id", nullable = true)
    private ChargingStation chargingStation;

    @ManyToOne
    @JoinColumn(name = "battery_id", nullable = true)
    private Battery battery;

    @ManyToOne
    @JoinColumn(name = "solarPanel_id", nullable = true)
    private SolarPanel solarPanel;

    private boolean feedback;

    @Column(name = "created_date", nullable = false, updatable = false)
    private LocalDateTime createdDate;

    @PrePersist
    public void onPrePersist() {
        this.createdDate = LocalDateTime.now(); // Set the current date and time just before saving
    }

}
