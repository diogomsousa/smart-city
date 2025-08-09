package com.evcharging.evcharging_backend.model;


import com.evcharging.evcharging_backend.enums.ConnectorType;
import jakarta.persistence.*;
import lombok.Data;

import java.util.List;

@Entity
@Data
@Table(name = "house")
public class House {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String doorNumber;
    //private String connectorType;

    @ElementCollection(targetClass = ConnectorType.class)
    @CollectionTable(name = "house_connector_types", joinColumns = @JoinColumn(name = "house_id"))
    @Column(name = "connector_type")
    @Enumerated(EnumType.STRING)
    private List<ConnectorType> connectorTypeList;

    private boolean hasSolarPanel;
    private Double minChargingPower;
    private Double maxChargingPower;
    private Double currentSolarPanelEnergyProduction;
    private Double energyStored;
    private Double longitude;
    private Double latitude;
    private boolean status;

    @OneToMany
    @JoinColumn(name = "solarPanel_id", nullable = true)
    private List<SolarPanel> solarPanelList;

    @OneToMany
    @JoinColumn(name = "vehicle_id", nullable = true)
    private List<Vehicle> authorizedVehicleList;
}
