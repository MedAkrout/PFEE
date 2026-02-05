package com.assurance.ProjetPFE.repository;


import org.springframework.data.jpa.repository.JpaRepository;

import com.assurance.ProjetPFE.model.Document;

public interface DocumentRepository extends JpaRepository<Document, Long> {
}
