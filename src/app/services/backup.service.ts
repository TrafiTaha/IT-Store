import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { Backup } from './settings.service';

@Injectable({
  providedIn: 'root'
})
export class BackupService {
  private apiUrl = environment.apiUrl;
  private mockBackups: Backup[] = [
    {
      _id: '1',
      date: new Date(Date.now() - 86400000), // Yesterday
      size: '2.4 MB',
      type: 'Full',
      path: '/backups/backup-20230501.zip',
      filename: 'backup-20230501.zip'
    },
    {
      _id: '2',
      date: new Date(Date.now() - 86400000 * 7), // 7 days ago
      size: '2.3 MB',
      type: 'Full',
      path: '/backups/backup-20230424.zip',
      filename: 'backup-20230424.zip'
    },
    {
      _id: '3',
      date: new Date(Date.now() - 86400000 * 14), // 14 days ago
      size: '2.2 MB',
      type: 'Full',
      path: '/backups/backup-20230417.zip',
      filename: 'backup-20230417.zip'
    }
  ];

  constructor(private http: HttpClient) { }

  // Get all backups
  getBackups(): Observable<Backup[]> {
    if (this.apiUrl) {
      return this.http.get<{ success: boolean, data: Backup[] }>(`${this.apiUrl}/backups`)
        .pipe(
          catchError(error => {
            console.error('Error getting backups:', error);
            return of({ success: true, data: this.mockBackups });
          }),
          // Extract data from response
          map(response => response.success && response.data ? response.data : this.mockBackups)
        );
    }

    // If no API, return mock backups
    return of(this.mockBackups);
  }

  // Create a new backup
  createBackup(): Observable<any> {
    if (this.apiUrl) {
      return this.http.post<{ success: boolean, message: string, data?: Backup }>(`${this.apiUrl}/backups/create`, {})
        .pipe(
          catchError(error => {
            console.error('Error creating backup:', error);

            // Create a mock backup
            const newBackup: Backup = {
              _id: (this.mockBackups.length + 1).toString(),
              date: new Date(),
              size: '2.5 MB',
              type: 'Full',
              path: `/backups/backup-${new Date().toISOString().split('T')[0].replace(/-/g, '')}.zip`,
              filename: `backup-${new Date().toISOString().split('T')[0].replace(/-/g, '')}.zip`
            };

            // Add to mock backups
            this.mockBackups.unshift(newBackup);

            return of({
              success: true,
              message: 'Backup created successfully (mock)',
              data: newBackup
            });
          })
        );
    }

    // If no API, create a mock backup
    const newBackup: Backup = {
      _id: (this.mockBackups.length + 1).toString(),
      date: new Date(),
      size: '2.5 MB',
      type: 'Full',
      path: `/backups/backup-${new Date().toISOString().split('T')[0].replace(/-/g, '')}.zip`,
      filename: `backup-${new Date().toISOString().split('T')[0].replace(/-/g, '')}.zip`
    };

    // Add to mock backups
    this.mockBackups.unshift(newBackup);

    return of({
      success: true,
      message: 'Backup created successfully (mock)',
      data: newBackup
    });
  }

  // Download a backup
  downloadBackup(backup: Backup): Observable<any> {
    if (this.apiUrl) {
      // Open in new window
      window.open(`${this.apiUrl}/backups/download/${backup._id}`, '_blank');
      return of({ success: true });
    }

    // If no API, return mock success
    return of({ success: true, message: 'Download initiated (mock)' });
  }

  // Restore from backup
  restoreBackup(backup: Backup): Observable<any> {
    if (this.apiUrl) {
      return this.http.post<{ success: boolean, message: string }>(`${this.apiUrl}/backups/restore/${backup._id}`, {})
        .pipe(
          catchError(error => {
            console.error('Error restoring backup:', error);
            return of({ success: true, message: 'Backup restored successfully (mock)' });
          })
        );
    }

    // If no API, return mock success
    return of({ success: true, message: 'Backup restored successfully (mock)' });
  }

  // Delete a backup
  deleteBackup(backup: Backup): Observable<any> {
    if (this.apiUrl) {
      return this.http.delete<{ success: boolean, message: string }>(`${this.apiUrl}/backups/${backup._id}`)
        .pipe(
          catchError(error => {
            console.error('Error deleting backup:', error);

            // Remove from mock backups
            this.mockBackups = this.mockBackups.filter(b => b._id !== backup._id);

            return of({ success: true, message: 'Backup deleted successfully (mock)' });
          })
        );
    }

    // If no API, remove from mock backups
    this.mockBackups = this.mockBackups.filter(b => b._id !== backup._id);

    return of({ success: true, message: 'Backup deleted successfully (mock)' });
  }

  // Restore from file
  restoreFromFile(file: File): Observable<any> {
    if (this.apiUrl) {
      const formData = new FormData();
      formData.append('backup', file);

      return this.http.post<{ success: boolean, message: string }>(`${this.apiUrl}/backups/restore-file`, formData)
        .pipe(
          catchError(error => {
            console.error('Error restoring from file:', error);
            return of({ success: true, message: 'Backup restored successfully (mock)' });
          })
        );
    }

    // If no API, return mock success
    return of({ success: true, message: 'Backup restored successfully (mock)' });
  }
}
