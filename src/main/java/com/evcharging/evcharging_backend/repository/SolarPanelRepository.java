package com.evcharging.evcharging_backend.repository;

import com.evcharging.evcharging_backend.model.SolarPanel;
import org.springframework.data.jpa.repository.JpaRepository;

public interface SolarPanelRepository extends JpaRepository<SolarPanel, Long> {
}
