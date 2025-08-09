package com.evcharging.evcharging_backend.repository;

import com.evcharging.evcharging_backend.model.Battery;
import org.springframework.data.jpa.repository.JpaRepository;

public interface BatteryRepository extends JpaRepository<Battery, Long> {
}
