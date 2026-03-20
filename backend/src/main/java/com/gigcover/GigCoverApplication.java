package com.gigcover;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableScheduling;

@SpringBootApplication
@EnableScheduling
public class GigCoverApplication {

    public static void main(String[] args) {
        SpringApplication.run(GigCoverApplication.class, args);
    }

}
