import { Component } from '@angular/core';
import { ChatService } from '../chat.service';

export interface ChatMessage {
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

@Component({
  selector: 'app-chat',
  standalone: false,
  templateUrl: './chat.component.html',
  styleUrl: './chat.component.css',
})
export class ChatComponent {
  messages: ChatMessage[] = [];
  inputMessage: string = '';
  isLoading: boolean = false;

  constructor(private chatService: ChatService) {
  }

  sendMessage() {
    if (!this.inputMessage.trim() || this.isLoading) return;

    this.addUserMessage(this.inputMessage);
    const userQuestion = this.inputMessage;
    this.inputMessage = '';
    this.isLoading = true;

    this.chatService.sendMessage(userQuestion).subscribe({
      next: (response: string) => {
        console.log('=== RÉPONSE REÇUE ===');
        console.log('Longueur:', response.length);
        console.log('Premiers caractères:', response.substring(0, 100));
        console.log('Derniers caractères:', response.substring(response.length - 100));
        console.log('======================');
        if (response && response.trim()){
          this.addBotMessage(response);
        }
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error:', error);
        this.isLoading = false;
      }
    });
  }

  private addUserMessage(text: string) {
    this.messages.push({
      text: text,
      sender: 'user',
      timestamp: new Date()
    });
  }

  private addBotMessage(text: string) {
    this.messages.push({
      text: text,
      sender: 'bot',
      timestamp: new Date()
    });
  }

}
