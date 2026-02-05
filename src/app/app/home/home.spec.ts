import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { HomeComponent } from './home';

describe('HomeComponent', () => {
  let component: HomeComponent;
  let fixture: ComponentFixture<HomeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomeComponent, FormsModule]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have initial empty messages array', () => {
    expect(component.messages).toEqual([]);
  });

  it('should have 4 starter prompts', () => {
    expect(component.starterPrompts.length).toBe(4);
  });

  it('should not send empty messages', () => {
    component.inputMessage = '';
    const initialLength = component.messages.length;
    component.sendMessage();
    expect(component.messages.length).toBe(initialLength);
  });

  it('should add user message when sending', (done) => {
    component.inputMessage = 'Test message';
    component.sendMessage();
    
    expect(component.messages.length).toBe(1);
    expect(component.messages[0].role).toBe('user');
    expect(component.messages[0].content).toBe('Test message');
    expect(component.inputMessage).toBe('');
    expect(component.isTyping).toBe(true);
    
    // Wait for simulated response
    setTimeout(() => {
      expect(component.messages.length).toBe(2);
      expect(component.messages[1].role).toBe('assistant');
      expect(component.isTyping).toBe(false);
      done();
    }, 2000);
  });

  it('should use starter prompt', (done) => {
    const prompt = 'Test starter prompt';
    component.useStarterPrompt(prompt);
    
    expect(component.messages.length).toBe(1);
    expect(component.messages[0].content).toBe(prompt);
    
    setTimeout(() => {
      expect(component.messages.length).toBe(2);
      done();
    }, 2000);
  });

  it('should handle textarea input', () => {
    const textarea = document.createElement('textarea');
    textarea.value = 'Test';
    const event = { target: textarea } as any;
    
    component.onInput(event);
    expect(textarea.style.height).toBe('auto');
  });

  it('should send message on Enter key', () => {
    component.inputMessage = 'Test message';
    spyOn(component, 'sendMessage');
    
    const event = new KeyboardEvent('keypress', { key: 'Enter' });
    component.onKeyPress(event);
    
    expect(component.sendMessage).toHaveBeenCalled();
  });

  it('should not send message on Shift+Enter', () => {
    component.inputMessage = 'Test message';
    spyOn(component, 'sendMessage');
    
    const event = new KeyboardEvent('keypress', { key: 'Enter', shiftKey: true });
    component.onKeyPress(event);
    
    expect(component.sendMessage).not.toHaveBeenCalled();
  });

  it('should copy message to clipboard', async () => {
    const testContent = 'Test message content';
    spyOn(navigator.clipboard, 'writeText').and.returnValue(Promise.resolve());
    
    await component.copyMessage(testContent);
    expect(navigator.clipboard.writeText).toHaveBeenCalledWith(testContent);
  });

  it('should regenerate response', (done) => {
    component.messages = [
      {
        id: '1',
        content: 'User message',
        role: 'user',
        timestamp: new Date()
      },
      {
        id: '2',
        content: 'Assistant message',
        role: 'assistant',
        timestamp: new Date()
      }
    ];

    component.regenerateResponse('2');
    
    expect(component.messages.length).toBe(1);
    expect(component.isTyping).toBe(true);
    
    setTimeout(() => {
      expect(component.messages.length).toBe(2);
      expect(component.messages[1].role).toBe('assistant');
      done();
    }, 2000);
  });

  it('should track messages by id', () => {
    const message = {
      id: 'test-123',
      content: 'Test',
      role: 'user' as const,
      timestamp: new Date()
    };
    
    const result = component.trackByMessageId(0, message);
    expect(result).toBe('test-123');
  });

  it('should generate unique message ids', () => {
    const id1 = (component as any).generateId();
    const id2 = (component as any).generateId();
    
    expect(id1).not.toBe(id2);
    expect(typeof id1).toBe('string');
    expect(typeof id2).toBe('string');
  });

  it('should generate response text', () => {
    const response = (component as any).generateResponse('test message');
    
    expect(typeof response).toBe('string');
    expect(response.length).toBeGreaterThan(0);
  });
});