package com.zus.retirement.dto;


import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class QuizDataRequest {

    @NotNull
    private String sessionId;
    @NotNull
    private Integer expectedPension;
    @NotNull
    private String gender;
    @NotNull
    private Integer age;
    @NotNull
    private Integer salary;
    @NotNull
    private Boolean includeSickLeave;
    @NotNull
    private Integer actualPension;
    @NotNull
    private Integer realPension;

}
