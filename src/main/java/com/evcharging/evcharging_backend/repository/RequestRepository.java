package com.evcharging.evcharging_backend.repository;

import com.evcharging.evcharging_backend.model.Request;
import org.springframework.data.jpa.repository.JpaRepository;

public interface RequestRepository extends JpaRepository<Request, Long> {
}
