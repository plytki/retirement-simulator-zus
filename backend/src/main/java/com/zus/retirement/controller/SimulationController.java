package com.zus.retirement.controller;

import com.zus.retirement.dto.QuizDataRequest;
import com.zus.retirement.dto.UpdatePostalCodeRequest;
import com.zus.retirement.model.SimulationData;
import com.zus.retirement.service.SimulationDataService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;


@RestController
@RequestMapping("/api/simulation")
@RequiredArgsConstructor
public class SimulationController {

    private final SimulationDataService simulationDataService;

    @PostMapping
    public SimulationData saveSimulation(@RequestBody QuizDataRequest request) {
        return simulationDataService.saveSimulation(request);
    }

    @PutMapping
    public ResponseEntity<SimulationData> updatePostalCode(@RequestBody UpdatePostalCodeRequest request) {
        return simulationDataService.updatePostalCode(request)
                .map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }
}
