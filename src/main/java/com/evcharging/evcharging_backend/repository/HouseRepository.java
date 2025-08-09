package com.evcharging.evcharging_backend.repository;

import com.evcharging.evcharging_backend.model.House;
import org.springframework.data.jpa.repository.JpaRepository;

public interface HouseRepository extends JpaRepository<House, Long> {
}
