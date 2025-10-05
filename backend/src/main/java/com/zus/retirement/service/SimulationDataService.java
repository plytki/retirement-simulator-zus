package com.zus.retirement.service;

import com.zus.retirement.dto.QuizDataRequest;
import com.zus.retirement.dto.UpdatePostalCodeRequest;
import com.zus.retirement.model.SimulationData;
import com.zus.retirement.repository.SimulationDataRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class SimulationDataService {

    private final SimulationDataRepository simulationDataRepository;

    public SimulationData saveSimulation(QuizDataRequest request) {
        SimulationData data = simulationDataRepository.findBySessionId(request.getSessionId())
                .orElse(new SimulationData());
        data.setSessionId(request.getSessionId());
        data.setCreatedAt(LocalDateTime.now());
        data.setExpectedPension(request.getExpectedPension());
        data.setGender(request.getGender());
        data.setAge(request.getAge());
        data.setSalary(request.getSalary());
        data.setIncludeSickLeave(request.getIncludeSickLeave());
        data.setActualPension(request.getActualPension());
        data.setRealPension(request.getRealPension());
        return simulationDataRepository.save(data);
    }

    public Optional<SimulationData> updatePostalCode(UpdatePostalCodeRequest request) {
        return simulationDataRepository.findBySessionId(request.getSessionId())
                .map(simulationData -> {
                    simulationData.setPostalCode(request.getPostalCode());
                    return simulationDataRepository.save(simulationData);
                });
    }

    public List<SimulationData> getLatestSimulations(int limit) {
        Pageable pageable = PageRequest.of(0, limit, Sort.by("createdAt").descending());
        return simulationDataRepository.findAll(pageable).getContent();
    }
}