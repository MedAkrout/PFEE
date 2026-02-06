import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

interface ChatHistory {
  id: string;
  title: string;
  timestamp: Date;
  preview: string;
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './sidebar.html',
  styleUrls: ['./sidebar.css']
})
export class SidebarComponent {
  @Output() newChat = new EventEmitter<void>();
  @Output() selectChat = new EventEmitter<string>();
  @Output() deleteChat = new EventEmitter<string>();

  isCollapsed = false;
  chatHistory: ChatHistory[] = [
    {
      id: '1',
      title: 'Project Planning Strategy',
      timestamp: new Date(Date.now() - 1000 * 60 * 30),
      preview: 'Help me create a comprehensive project plan...'
    },
    {
      id: '2',
      title: 'Code Review: React Components',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2),
      preview: 'Can you review my React component structure...'
    },
    {
      id: '3',
      title: 'Marketing Copy Ideas',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 5),
      preview: 'I need creative marketing copy for...'
    },
    {
      id: '4',
      title: 'Database Schema Design',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24),
      preview: 'Help me design a database schema for...'
    },
    {
      id: '5',
      title: 'Python Debugging Help',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2),
      preview: 'I\'m getting an error in my Python code...'
    }
  ];

  selectedChatId: string | null = null;
  hoveredChatId: string | null = null;

  toggleSidebar() {
    this.isCollapsed = !this.isCollapsed;
  }

  onNewChat() {
    this.selectedChatId = null;
    this.newChat.emit();
  }

  onSelectChat(chatId: string) {
    this.selectedChatId = chatId;
    this.selectChat.emit(chatId);
  }

  onDeleteChat(event: Event, chatId: string) {
    event.stopPropagation();
    this.chatHistory = this.chatHistory.filter(chat => chat.id !== chatId);
    this.deleteChat.emit(chatId);
    if (this.selectedChatId === chatId) {
      this.selectedChatId = null;
    }
  }

  getRelativeTime(date: Date): string {
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString();
  }

  trackByChatId(index: number, chat: ChatHistory): string {
    return chat.id;
  }
}