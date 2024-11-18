package com.evcharging.evcharging_backend.repository;

import com.evcharging.evcharging_backend.model.Experience;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ExperienceRepository extends JpaRepository<Experience, Long> {
}
