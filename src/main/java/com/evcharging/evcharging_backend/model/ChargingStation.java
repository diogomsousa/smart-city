package com.evcharging.evcharging_backend.model;

import com.evcharging.evcharging_backend.enums.ConnectorType;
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
    private String locationType;
    private String zipCode;
    private String city;
    private String chargingStandard;
    private int voltageSupported;
    private int energyDelivered;
    private Double minPowerRange;
    private Double maxPowerRange;
    private boolean status;

    @ElementCollection(targetClass = ConnectorType.class)
    @CollectionTable(name = "station_connector_types", joinColumns = @JoinColumn(name = "station_id"))
    @Column(name = "connector_type")
    @Enumerated(EnumType.STRING)
    private List<ConnectorType> connectorTypeList;
    private String paymentModel;
    private Double longitude;
    private Double latitude;

}