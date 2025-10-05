package com.zus.retirement.service;

import org.springframework.stereotype.Service;

@Service
public class PensionCalculationService {

    public double estimateAccumulatedCapital(double salary, int startYear) {
        int currentYear = java.time.Year.now().getValue();
        int yearsOfWork = currentYear - startYear;
        return salary * 0.1952 * yearsOfWork;
    }

    public double forecastFutureContributions(double salary, int age) {
        int retirementAge = 65;
        int yearsToRetirement = retirementAge - age;
        return salary * 0.1952 * yearsToRetirement;
    }

    public double calculatePension(double accumulatedCapital, double futureContributions) {
        double averageLifeExpectancy = 210;
        return (accumulatedCapital + futureContributions) / averageLifeExpectancy;
    }

    public double adjustForInflation(double pension) {
        double inflationRate = 0.025;
        return pension * (1 - inflationRate);
    }

    public double[] calculateVariants(double pension) {
        double[] variants = new double[3];
        variants[0] = pension * 1.05;
        variants[1] = pension * 1.10;
        variants[2] = pension * 1.25;
        return variants;
    }
}
