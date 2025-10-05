package com.zus.retirement;

import dev.samstevens.totp.spring.autoconfigure.TotpAutoConfiguration;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Import;

@SpringBootApplication
@Import(TotpAutoConfiguration.class)
public class RetirementApplication {

    public static void main(String[] args) {
        SpringApplication.run(RetirementApplication.class, args);
    }

}
