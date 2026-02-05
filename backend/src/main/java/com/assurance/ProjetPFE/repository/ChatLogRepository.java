package com.assurance.ProjetPFE.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.assurance.ProjetPFE.model.ChatLog;

public interface ChatLogRepository extends JpaRepository<ChatLog, Long> {
}
