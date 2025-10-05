package com.zus.retirement.dto;

import lombok.Data;

@Data
public class UpdatePostalCodeRequest {
    private String sessionId;
    private String postalCode;
}
