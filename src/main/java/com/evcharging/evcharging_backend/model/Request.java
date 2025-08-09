package com.evcharging.evcharging_backend.model;



import jakarta.persistence.*;
import lombok.Data;

import java.util.Date;
import java.util.List;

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

    @Lob
    @Column(name = "vehicleSnapshot")
    private String vehicleSnapshot;

    @Lob
    @Column(name = "batterySnapshot")
    private String batterySnapshot;

    @Lob
    @Column(name = "targetHouseSnapshot")
    private String targetHouseSnapshot;

    @Lob
    @Column(name = "targetChargingStationSnapshot")
    private String targetChargingStationSnapshot;

    @Lob
    @Column(name = "targetSolarPanelSnapshot")
    private String targetSolarPanelSnapshot;


}
