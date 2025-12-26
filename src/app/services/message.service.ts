import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { environment } from '../../environments/environment';

export interface Message {
  _id?: string;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  status?: string;
  createdAt?: Date;
}

@Injectable({
  providedIn: 'root'
})
export class MessageService {
  private apiUrl = `${environment.apiUrl}/messages`;

  constructor(private http: HttpClient) { }

  // Get all messages
  getMessages(): Observable<Message[]> {
    return this.http.get<{success: boolean, data: Message[]}>(`${this.apiUrl}`)
      .pipe(
        map(response => {
          console.log('Messages response:', response);
          return response.data;
        }),
        catchError(error => {
          console.error('Error fetching messages:', error);
          return of([]);
        })
      );
  }

  // Get a single message
  getMessage(id: string): Observable<Message | null> {
    return this.http.get<{success: boolean, data: Message}>(`${this.apiUrl}/${id}`)
      .pipe(
        map(response => response.data),
        catchError(error => {
          console.error(`Error fetching message ${id}:`, error);
          return of(null);
        })
      );
  }

  // Create a new message
  createMessage(message: Message): Observable<Message | null> {
    return this.http.post<{success: boolean, data: Message}>(`${this.apiUrl}`, message)
      .pipe(
        map(response => response.data),
        catchError(error => {
          console.error('Error creating message:', error);
          return of(null);
        })
      );
  }

  // Update a message
  updateMessage(id: string, message: Partial<Message>): Observable<Message | null> {
    return this.http.put<{success: boolean, data: Message}>(`${this.apiUrl}/${id}`, message)
      .pipe(
        map(response => response.data),
        catchError(error => {
          console.error(`Error updating message ${id}:`, error);
          return of(null);
        })
      );
  }

  // Delete a message
  deleteMessage(id: string): Observable<boolean> {
    return this.http.delete<{success: boolean}>(`${this.apiUrl}/${id}`)
      .pipe(
        map(response => response.success),
        catchError(error => {
          console.error(`Error deleting message ${id}:`, error);
          return of(false);
        })
      );
  }

  // Mark a message as read
  markAsRead(id: string): Observable<Message | null> {
    return this.http.patch<{success: boolean, data: Message}>(`${this.apiUrl}/${id}/read`, {})
      .pipe(
        map(response => response.data),
        catchError(error => {
          console.error(`Error marking message ${id} as read:`, error);
          return of(null);
        })
      );
  }

  // Mark a message as replied
  markAsReplied(id: string): Observable<Message | null> {
    return this.http.patch<{success: boolean, data: Message}>(`${this.apiUrl}/${id}/replied`, {})
      .pipe(
        map(response => response.data),
        catchError(error => {
          console.error(`Error marking message ${id} as replied:`, error);
          return of(null);
        })
      );
  }
}
