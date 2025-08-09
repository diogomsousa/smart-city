package com.evcharging.evcharging_backend.repository;

import com.evcharging.evcharging_backend.model.ChargingStation;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ChargingStationRepository extends JpaRepository<ChargingStation, Long> {
}
