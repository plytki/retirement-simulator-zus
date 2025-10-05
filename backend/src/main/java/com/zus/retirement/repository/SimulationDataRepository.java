package com.zus.retirement.repository;

import com.zus.retirement.model.SimulationData;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface SimulationDataRepository extends JpaRepository<SimulationData, Long> {
    Optional<SimulationData> findBySessionId(String sessionId);
}
