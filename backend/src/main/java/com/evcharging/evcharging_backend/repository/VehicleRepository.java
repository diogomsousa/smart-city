package com.evcharging.evcharging_backend.repository;

import com.evcharging.evcharging_backend.model.Vehicle;
import org.springframework.data.jpa.repository.JpaRepository;

public interface VehicleRepository extends JpaRepository<Vehicle, Long> {
}
