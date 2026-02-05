import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SidebarComponent } from './sidebar';

describe('SidebarComponent', () => {
  let component: SidebarComponent;
  let fixture: ComponentFixture<SidebarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SidebarComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SidebarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should toggle sidebar collapse state', () => {
    const initialState = component.isCollapsed;
    component.toggleSidebar();
    expect(component.isCollapsed).toBe(!initialState);
  });

  it('should emit newChat event when onNewChat is called', () => {
    spyOn(component.newChat, 'emit');
    component.onNewChat();
    expect(component.newChat.emit).toHaveBeenCalled();
    expect(component.selectedChatId).toBeNull();
  });

  it('should emit selectChat event with chatId', () => {
    spyOn(component.selectChat, 'emit');
    const testChatId = 'test-chat-123';
    component.onSelectChat(testChatId);
    expect(component.selectChat.emit).toHaveBeenCalledWith(testChatId);
    expect(component.selectedChatId).toBe(testChatId);
  });

  it('should delete chat and emit deleteChat event', () => {
    spyOn(component.deleteChat, 'emit');
    const event = new Event('click');
    const chatIdToDelete = '1';
    const initialLength = component.chatHistory.length;
    
    component.onDeleteChat(event, chatIdToDelete);
    
    expect(component.deleteChat.emit).toHaveBeenCalledWith(chatIdToDelete);
    expect(component.chatHistory.length).toBe(initialLength - 1);
    expect(component.chatHistory.find(chat => chat.id === chatIdToDelete)).toBeUndefined();
  });

  it('should return "Just now" for recent timestamps', () => {
    const now = new Date();
    const result = component.getRelativeTime(now);
    expect(result).toBe('Just now');
  });

  it('should return minutes for timestamps less than 1 hour old', () => {
    const date = new Date(Date.now() - 1000 * 60 * 30); // 30 minutes ago
    const result = component.getRelativeTime(date);
    expect(result).toContain('m ago');
  });

  it('should return hours for timestamps less than 24 hours old', () => {
    const date = new Date(Date.now() - 1000 * 60 * 60 * 5); // 5 hours ago
    const result = component.getRelativeTime(date);
    expect(result).toContain('h ago');
  });

  it('should have initial chat history', () => {
    expect(component.chatHistory.length).toBeGreaterThan(0);
  });

  it('should track chat by id', () => {
    const chat = component.chatHistory[0];
    const result = component.trackByChatId(0, chat);
    expect(result).toBe(chat.id);
  });
});