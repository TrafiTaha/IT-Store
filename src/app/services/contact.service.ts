import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Contact, ContactStatus } from '../models/contact';
import { ApiService } from './api.service';

@Injectable({
  providedIn: 'root'
})
export class ContactService {
  private endpoint = 'contact';

  constructor(private apiService: ApiService) { }

  // Submit a contact form
  submitContactForm(contact: Contact): Observable<Contact> {
    return this.apiService.post<Contact>(this.endpoint, contact);
  }

  // Get all contact submissions (admin only)
  getContactSubmissions(): Observable<Contact[]> {
    return this.apiService.get<Contact[]>(this.endpoint);
  }

  // Get a specific contact submission by ID (admin only)
  getContactSubmission(id: string): Observable<Contact> {
    return this.apiService.getById<Contact>(this.endpoint, id);
  }

  // Update a contact submission status (admin only)
  updateContactStatus(id: string, status: ContactStatus): Observable<Contact> {
    return this.apiService.putById<Contact>(this.endpoint, id, { status });
  }

  // Delete a contact submission (admin only)
  deleteContactSubmission(id: string): Observable<any> {
    return this.apiService.delete<any>(this.endpoint, id);
  }

  // Get contact submissions by status (admin only)
  getContactSubmissionsByStatus(status: ContactStatus): Observable<Contact[]> {
    return this.apiService.get<Contact[]>(`${this.endpoint}/status/${status}`);
  }
}
