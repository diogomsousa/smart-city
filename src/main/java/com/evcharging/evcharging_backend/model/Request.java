package com.evcharging.evcharging_backend.model;


import jakarta.persistence.*;
import lombok.Data;

import java.util.Date;

@Entity
@Data
@Table(name = "request")
public class Request {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String requestType;
    private String entityType;
    private Double distance;

    private Date requestTime;

    //ªª Battery ªª

    @ManyToOne
    @JoinColumn(name = "battery_id", nullable = true)
    private Battery battery;

    //ªª Vehicle ªª

    @ManyToOne
    @JoinColumn(name = "vehicle_id", nullable = true)
    private Vehicle vehicle;

}
