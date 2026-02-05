import { Component, ViewChild, ElementRef, AfterViewChecked } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SidebarComponent } from '../sidebar/sidebar';

interface Message {
  id: string;
  content: string;
  role: 'user' | 'assistant';
  timestamp: Date;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule, SidebarComponent],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class HomeComponent implements AfterViewChecked {
  @ViewChild('messagesContainer') private messagesContainer!: ElementRef;
  @ViewChild('textareaInput') private textareaInput!: ElementRef;
  
  messages: Message[] = [];
  inputMessage: string = '';
  isTyping: boolean = false;
  private shouldScroll: boolean = false;

  // Starter prompts for empty state
  starterPrompts = [
    {
      icon: '✨',
      title: 'Creative Writing',
      description: 'Craft compelling stories and content',
      prompt: 'Help me write a compelling story about...'
    },
    {
      icon: '💡',
      title: 'Problem Solving',
      description: 'Break down complex challenges',
      prompt: 'I need help solving this challenge...'
    },
    {
      icon: '📊',
      title: 'Data Analysis',
      description: 'Extract insights from your data',
      prompt: 'Analyze this data and provide insights...'
    },
    {
      icon: '🎨',
      title: 'Design Feedback',
      description: 'Get expert design critiques',
      prompt: 'Review my design and suggest improvements...'
    }
  ];

  ngAfterViewChecked() {
    if (this.shouldScroll) {
      this.scrollToBottom();
      this.shouldScroll = false;
    }
  }

  scrollToBottom(): void {
    try {
      if (this.messagesContainer) {
        this.messagesContainer.nativeElement.scrollTop = 
          this.messagesContainer.nativeElement.scrollHeight;
      }
    } catch(err) {
      console.error('Scroll error:', err);
    }
  }

  sendMessage(messageText?: string) {
    const text = messageText || this.inputMessage.trim();
    
    if (!text) return;

    // Add user message
    const userMessage: Message = {
      id: this.generateId(),
      content: text,
      role: 'user',
      timestamp: new Date()
    };

    this.messages.push(userMessage);
    this.inputMessage = '';
    this.shouldScroll = true;

    // Reset textarea height
    if (this.textareaInput) {
      this.textareaInput.nativeElement.style.height = 'auto';
    }

    // Simulate AI response
    this.isTyping = true;
    
    setTimeout(() => {
      const assistantMessage: Message = {
        id: this.generateId(),
        content: this.generateResponse(text),
        role: 'assistant',
        timestamp: new Date()
      };

      this.messages.push(assistantMessage);
      this.isTyping = false;
      this.shouldScroll = true;
    }, 1500);
  }

  useStarterPrompt(prompt: string) {
    this.inputMessage = prompt;
    this.sendMessage();
  }

  onInput(event: Event): void {
    const textarea = event.target as HTMLTextAreaElement;
    textarea.style.height = 'auto';
    textarea.style.height = Math.min(textarea.scrollHeight, 200) + 'px';
  }

  onKeyPress(event: KeyboardEvent): void {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      this.sendMessage();
    }
  }

  private generateId(): string {
    return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }

  private generateResponse(userMessage: string): string {
    // Simulate different responses based on keywords
    const responses = [
      "I'd be happy to help you with that! Let me break this down step by step...",
      "That's an interesting question! Based on what you've described, here are my thoughts...",
      "I understand what you're looking for. Here's a comprehensive approach to tackle this...",
      "Great question! Let me provide you with a detailed analysis of this topic...",
      "I can definitely assist with that. Here's what I recommend based on best practices..."
    ];

    return responses[Math.floor(Math.random() * responses.length)];
  }

  copyMessage(content: string): void {
    navigator.clipboard.writeText(content).then(() => {
      console.log('Message copied to clipboard');
    });
  }

  regenerateResponse(messageId: string): void {
    const messageIndex = this.messages.findIndex(m => m.id === messageId);
    if (messageIndex > 0) {
      const previousUserMessage = this.messages[messageIndex - 1];
      if (previousUserMessage.role === 'user') {
        this.messages.splice(messageIndex, 1);
        this.sendMessage(previousUserMessage.content);
      }
    }
  }

  trackByMessageId(index: number, message: Message): string {
    return message.id;
  }
}