package com.gigcover.model;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDate;

@Data
@Entity
@Table(name = "Policies")
public class Policy {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long userId;

    @Column(unique = true)
    private String policyCode;

    private LocalDate startDate;
    private LocalDate endDate;
    private double premiumAmount;
    private double maxCoverage;

    @Enumerated(EnumType.STRING)
    private PolicyStatus status;

    public enum PolicyStatus {
        ACTIVE, EXPIRED, CANCELED
    }
}
