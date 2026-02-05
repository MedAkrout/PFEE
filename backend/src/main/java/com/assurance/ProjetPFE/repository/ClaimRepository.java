package com.assurance.ProjetPFE.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.assurance.ProjetPFE.model.Claim;

public interface ClaimRepository extends JpaRepository<Claim, Long> {
}
