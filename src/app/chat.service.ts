import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';


export interface ChatMessage {
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

@Injectable({
  providedIn: 'root',
})
export class ChatService {
  private apiUrl = 'http://localhost:8888/chat/ask';

  constructor(private http: HttpClient) {}

  sendMessage(question: string): Observable<string> {
    const params = new HttpParams().set('question', question);
    return this.http.get(this.apiUrl, {
      params: params,
      responseType: 'text'
    });
  }
}
