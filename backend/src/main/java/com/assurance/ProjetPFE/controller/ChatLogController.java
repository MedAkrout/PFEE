package com.assurance.ProjetPFE.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.assurance.ProjetPFE.model.ChatLog;
import com.assurance.ProjetPFE.repository.ChatLogRepository;

@RestController
@RequestMapping("/api/chatlogs")
public class ChatLogController {

    @Autowired
    private ChatLogRepository chatLogRepository;

    @GetMapping
    public List<ChatLog> getAllChatLogs() {
        return chatLogRepository.findAll();
    }

    @PostMapping
    public ChatLog createChatLog(@RequestBody ChatLog chatLog) {
        return chatLogRepository.save(chatLog);
    }
}

