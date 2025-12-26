import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';

@Injectable({
  providedIn: 'root'
})
export class StorageService {
  private endpoint = 'upload';

  constructor(private apiService: ApiService, private http: HttpClient) { }

  // Upload a single file
  uploadFile(file: File): Observable<any> {
    const formData = new FormData();
    formData.append('file', file);

    return this.apiService.post<{ url: string }>(`${this.endpoint}`, formData);
  }

  // Upload multiple files
  uploadFiles(files: File[]): Observable<any> {
    const formData = new FormData();

    files.forEach((file, index) => {
      formData.append(`file${index}`, file);
    });

    return this.apiService.post<{ urls: string[] }>(`${this.endpoint}/multiple`, formData);
  }

  // Delete a file
  deleteFile(fileUrl: string): Observable<any> {
    // Extract filename from URL
    const filename = fileUrl.substring(fileUrl.lastIndexOf('/') + 1);
    return this.apiService.delete<{ success: boolean }>(`${this.endpoint}`, filename);
  }
}
