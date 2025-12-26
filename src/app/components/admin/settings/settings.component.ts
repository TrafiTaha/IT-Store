import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../../environments/environment';
import { AuthService } from '../../../services/auth.service';
import { finalize } from 'rxjs/operators';
import { SettingsService } from '../../../services/settings.service';
import { BackupService } from '../../../services/backup.service';

// Settings interfaces
interface BusinessHours {
  isOpen: boolean;
  openTime: string;
  closeTime: string;
}

interface GeneralSettings {
  siteName: string;
  siteDescription: string;
  contactEmail: string;
  phoneNumber: string;
  address: string;
  socialMedia: {
    facebook: string;
    twitter: string;
    instagram: string;
    linkedin: string;
  };
  businessHours: {
    [key: string]: BusinessHours;
    monday: BusinessHours;
    tuesday: BusinessHours;
    wednesday: BusinessHours;
    thursday: BusinessHours;
    friday: BusinessHours;
    saturday: BusinessHours;
    sunday: BusinessHours;
  };
}

interface AppearanceSettings {
  defaultTheme: 'light' | 'dark';
  primaryColor: string;
  customCss: string;
  logo: string;
  favicon: string;
}

interface SeoSettings {
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  robotsTxt: string;
  googleAnalyticsId: string;
}

interface NotificationSettings {
  newUser: boolean;
  newMessage: boolean;
  newOrder: boolean;
  browserNotifications: boolean;
  email: string;
}

interface BackupSettings {
  frequency: 'daily' | 'weekly' | 'monthly';
  dayOfWeek: string;
  dayOfMonth: string;
  time: string;
  sendNotification: boolean;
}

// Import the Settings type from the service
import { Settings as ServiceSettings } from '../../../services/settings.service';

// Use the imported type
type Settings = ServiceSettings;

// Import the Backup type from the service
import { Backup as ServiceBackup } from '../../../services/settings.service';

// Use the imported type
type Backup = ServiceBackup;

@Component({
  selector: 'app-settings',
  templateUrl: './settings.component.html',
  styleUrls: ['./settings.component.css']
})
export class SettingsComponent implements OnInit {
  // Active tab
  activeSettingsTab: 'general' | 'appearance' | 'seo' | 'notifications' | 'backup' = 'general';

  // Settings data
  settings: Settings = {
    general: {
      siteName: 'TechGuru',
      siteDescription: 'Your IT solutions partner',
      contactEmail: 'contact@techguru.com',
      phoneNumber: '+1 (123) 456-7890',
      address: '123 Tech Street, IT City, 12345',
      socialMedia: {
        facebook: 'https://facebook.com/techguru',
        twitter: 'https://twitter.com/techguru',
        instagram: 'https://instagram.com/techguru',
        linkedin: 'https://linkedin.com/company/techguru'
      },
      businessHours: {
        monday: { isOpen: true, openTime: '09:00', closeTime: '17:00' },
        tuesday: { isOpen: true, openTime: '09:00', closeTime: '17:00' },
        wednesday: { isOpen: true, openTime: '09:00', closeTime: '17:00' },
        thursday: { isOpen: true, openTime: '09:00', closeTime: '17:00' },
        friday: { isOpen: true, openTime: '09:00', closeTime: '17:00' },
        saturday: { isOpen: false, openTime: '10:00', closeTime: '15:00' },
        sunday: { isOpen: false, openTime: '10:00', closeTime: '15:00' }
      }
    },
    appearance: {
      defaultTheme: 'light',
      primaryColor: '#ff4906',
      customCss: '',
      logo: '',
      favicon: ''
    },
    seo: {
      metaTitle: 'TechGuru - IT Solutions & Services',
      metaDescription: 'TechGuru provides professional IT services and solutions for businesses of all sizes.',
      metaKeywords: 'IT services, tech solutions, web development, cybersecurity',
      ogTitle: 'TechGuru - IT Solutions & Services',
      ogDescription: 'Professional IT services and solutions for businesses of all sizes.',
      ogImage: '',
      robotsTxt: 'User-agent: *\nAllow: /\nDisallow: /admin/',
      googleAnalyticsId: ''
    },
    notifications: {
      newUser: true,
      newMessage: true,
      newOrder: true,
      browserNotifications: false,
      email: 'admin@techguru.com'
    },
    backup: {
      frequency: 'weekly',
      dayOfWeek: '1',
      dayOfMonth: '1',
      time: '00:00',
      sendNotification: true
    }
  };

  // Color options for theme
  colorOptions = [
    { name: 'Orange (Default)', value: '#ff4906' },
    { name: 'Blue', value: '#4f46e5' },
    { name: 'Green', value: '#10b981' },
    { name: 'Red', value: '#ef4444' },
    { name: 'Purple', value: '#8b5cf6' },
    { name: 'Teal', value: '#14b8a6' },
    { name: 'Pink', value: '#ec4899' },
    { name: 'Yellow', value: '#f59e0b' }
  ];

  // Business days for business hours
  businessDays = [
    { key: 'monday', name: 'Monday' },
    { key: 'tuesday', name: 'Tuesday' },
    { key: 'wednesday', name: 'Wednesday' },
    { key: 'thursday', name: 'Thursday' },
    { key: 'friday', name: 'Friday' },
    { key: 'saturday', name: 'Saturday' },
    { key: 'sunday', name: 'Sunday' }
  ];

  // Days of month for backup schedule
  daysOfMonth = Array.from({ length: 31 }, (_, i) => i + 1);

  // Backup related
  backups: Backup[] = [];
  showBackupSchedule = false;
  backupFile: File | null = null;

  // Loading states
  loading = {
    general: false,
    appearance: false,
    seo: false,
    notifications: false,
    backup: false
  };

  // Success/error messages
  messages = {
    general: { success: '', error: '' },
    appearance: { success: '', error: '' },
    seo: { success: '', error: '' },
    notifications: { success: '', error: '' },
    backup: { success: '', error: '' }
  };

  // Original settings for reset functionality
  private originalSettings: Settings | null = null;

  constructor(
    private http: HttpClient,
    private authService: AuthService,
    private settingsService: SettingsService,
    private backupService: BackupService
  ) { }

  ngOnInit(): void {
    // Load settings from API or localStorage
    this.loadSettings();

    // Load backups
    this.loadBackups();

    // Store original settings for reset functionality
    this.originalSettings = JSON.parse(JSON.stringify(this.settings));
  }

  // Tab navigation
  setActiveSettingsTab(tab: 'general' | 'appearance' | 'seo' | 'notifications' | 'backup'): void {
    this.activeSettingsTab = tab;
  }

  // Load settings from API or localStorage
  loadSettings(): void {
    this.settingsService.getSettings().subscribe({
      next: (settings) => {
        this.settings = settings;
        this.originalSettings = JSON.parse(JSON.stringify(this.settings));
      },
      error: (error) => {
        console.error('Error loading settings:', error);
      }
    });
  }

  // Save general settings
  saveGeneralSettings(): void {
    this.loading.general = true;
    this.messages.general = { success: '', error: '' };

    this.settingsService.updateGeneralSettings(this.settings.general)
      .pipe(finalize(() => this.loading.general = false))
      .subscribe({
        next: (response) => {
          if (response && response.success) {
            this.messages.general.success = 'General settings saved successfully!';
            setTimeout(() => this.messages.general.success = '', 3000);
          } else {
            this.messages.general.error = response.message || 'Failed to save general settings.';
          }
        },
        error: (error) => {
          console.error('Error saving general settings:', error);
          this.messages.general.error = 'Failed to save general settings. Please try again.';
        }
      });
  }

  // Reset general settings
  resetGeneralSettings(): void {
    if (this.originalSettings) {
      this.settings.general = JSON.parse(JSON.stringify(this.originalSettings.general));
    }
  }

  // Save appearance settings
  saveAppearanceSettings(): void {
    this.loading.appearance = true;
    this.messages.appearance = { success: '', error: '' };

    this.settingsService.updateAppearanceSettings(this.settings.appearance)
      .pipe(finalize(() => this.loading.appearance = false))
      .subscribe({
        next: (response) => {
          if (response && response.success) {
            this.messages.appearance.success = 'Appearance settings saved successfully!';
            setTimeout(() => this.messages.appearance.success = '', 3000);
          } else {
            this.messages.appearance.error = response.message || 'Failed to save appearance settings.';
          }
        },
        error: (error) => {
          console.error('Error saving appearance settings:', error);
          this.messages.appearance.error = 'Failed to save appearance settings. Please try again.';
        }
      });
  }

  // Reset appearance settings
  resetAppearanceSettings(): void {
    if (this.originalSettings) {
      this.settings.appearance = JSON.parse(JSON.stringify(this.originalSettings.appearance));
    }
  }

  // Save SEO settings
  saveSeoSettings(): void {
    this.loading.seo = true;
    this.messages.seo = { success: '', error: '' };

    this.settingsService.updateSeoSettings(this.settings.seo)
      .pipe(finalize(() => this.loading.seo = false))
      .subscribe({
        next: (response) => {
          if (response && response.success) {
            this.messages.seo.success = 'SEO settings saved successfully!';
            setTimeout(() => this.messages.seo.success = '', 3000);
          } else {
            this.messages.seo.error = response.message || 'Failed to save SEO settings.';
          }
        },
        error: (error) => {
          console.error('Error saving SEO settings:', error);
          this.messages.seo.error = 'Failed to save SEO settings. Please try again.';
        }
      });
  }

  // Reset SEO settings
  resetSeoSettings(): void {
    if (this.originalSettings) {
      this.settings.seo = JSON.parse(JSON.stringify(this.originalSettings.seo));
    }
  }

  // Save notification settings
  saveNotificationSettings(): void {
    this.loading.notifications = true;
    this.messages.notifications = { success: '', error: '' };

    this.settingsService.updateNotificationSettings(this.settings.notifications)
      .pipe(finalize(() => this.loading.notifications = false))
      .subscribe({
        next: (response) => {
          if (response && response.success) {
            this.messages.notifications.success = 'Notification settings saved successfully!';
            setTimeout(() => this.messages.notifications.success = '', 3000);
          } else {
            this.messages.notifications.error = response.message || 'Failed to save notification settings.';
          }
        },
        error: (error) => {
          console.error('Error saving notification settings:', error);
          this.messages.notifications.error = 'Failed to save notification settings. Please try again.';
        }
      });
  }

  // Reset notification settings
  resetNotificationSettings(): void {
    if (this.originalSettings) {
      this.settings.notifications = JSON.parse(JSON.stringify(this.originalSettings.notifications));
    }
  }

  // Load backups
  loadBackups(): void {
    this.backupService.getBackups().subscribe({
      next: (backups) => {
        this.backups = backups;
      },
      error: (error) => {
        console.error('Error loading backups:', error);
      }
    });
  }

  // Create backup
  createBackup(): void {
    this.loading.backup = true;
    this.messages.backup = { success: '', error: '' };

    this.backupService.createBackup()
      .pipe(finalize(() => this.loading.backup = false))
      .subscribe({
        next: (response) => {
          if (response && response.success) {
            this.messages.backup.success = 'Backup created successfully!';
            setTimeout(() => this.messages.backup.success = '', 3000);

            // Reload backups
            this.loadBackups();
          } else {
            this.messages.backup.error = response.message || 'Failed to create backup.';
          }
        },
        error: (error) => {
          console.error('Error creating backup:', error);
          this.messages.backup.error = 'Failed to create backup. Please try again.';
        }
      });
  }

  // Schedule backup
  scheduleBackup(): void {
    this.showBackupSchedule = true;
  }

  // Save backup schedule
  saveBackupSchedule(): void {
    this.loading.backup = true;
    this.messages.backup = { success: '', error: '' };

    this.settingsService.updateBackupSettings(this.settings.backup)
      .pipe(finalize(() => this.loading.backup = false))
      .subscribe({
        next: (response) => {
          if (response && response.success) {
            this.messages.backup.success = 'Backup schedule saved successfully!';
            setTimeout(() => this.messages.backup.success = '', 3000);
            this.showBackupSchedule = false;
          } else {
            this.messages.backup.error = response.message || 'Failed to save backup schedule.';
          }
        },
        error: (error) => {
          console.error('Error saving backup schedule:', error);
          this.messages.backup.error = 'Failed to save backup schedule. Please try again.';
        }
      });
  }

  // Cancel backup schedule
  cancelBackupSchedule(): void {
    this.showBackupSchedule = false;
  }

  // Download backup
  downloadBackup(backup: Backup): void {
    this.backupService.downloadBackup(backup).subscribe();
  }

  // Restore backup
  restoreBackup(backup: Backup): void {
    if (confirm(`Are you sure you want to restore from this backup? This will overwrite your current data. Backup date: ${backup.date.toLocaleString()}`)) {
      this.loading.backup = true;
      this.messages.backup = { success: '', error: '' };

      this.backupService.restoreBackup(backup)
        .pipe(finalize(() => this.loading.backup = false))
        .subscribe({
          next: (response) => {
            if (response && response.success) {
              this.messages.backup.success = 'Backup restored successfully!';
              setTimeout(() => this.messages.backup.success = '', 3000);
            } else {
              this.messages.backup.error = response.message || 'Failed to restore backup.';
            }
          },
          error: (error) => {
            console.error('Error restoring backup:', error);
            this.messages.backup.error = 'Failed to restore backup. Please try again.';
          }
        });
    }
  }

  // Delete backup
  deleteBackup(backup: Backup): void {
    if (confirm(`Are you sure you want to delete this backup? This action cannot be undone. Backup date: ${backup.date.toLocaleString()}`)) {
      this.loading.backup = true;
      this.messages.backup = { success: '', error: '' };

      this.backupService.deleteBackup(backup)
        .pipe(finalize(() => this.loading.backup = false))
        .subscribe({
          next: (response) => {
            if (response && response.success) {
              this.messages.backup.success = 'Backup deleted successfully!';
              setTimeout(() => this.messages.backup.success = '', 3000);

              // Reload backups
              this.loadBackups();
            } else {
              this.messages.backup.error = response.message || 'Failed to delete backup.';
            }
          },
          error: (error) => {
            console.error('Error deleting backup:', error);
            this.messages.backup.error = 'Failed to delete backup. Please try again.';
          }
        });
    }
  }

  // Handle backup file selection
  onBackupFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.backupFile = input.files[0];
    }
  }

  // Restore from file
  restoreFromFile(): void {
    if (!this.backupFile) return;

    if (confirm(`Are you sure you want to restore from this backup file? This will overwrite your current data. File: ${this.backupFile.name}`)) {
      this.loading.backup = true;
      this.messages.backup = { success: '', error: '' };

      this.backupService.restoreFromFile(this.backupFile)
        .pipe(finalize(() => this.loading.backup = false))
        .subscribe({
          next: (response) => {
            if (response && response.success) {
              this.messages.backup.success = 'Backup restored successfully!';
              setTimeout(() => this.messages.backup.success = '', 3000);
              this.backupFile = null;
            } else {
              this.messages.backup.error = response.message || 'Failed to restore backup.';
            }
          },
          error: (error) => {
            console.error('Error restoring backup:', error);
            this.messages.backup.error = 'Failed to restore backup. Please try again.';
          }
        });
    }
  }

  // Handle logo file upload
  onLogoChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      const file = input.files[0];

      // Read file as data URL
      const reader = new FileReader();
      reader.onload = () => {
        this.settings.appearance.logo = reader.result as string;
      };
      reader.readAsDataURL(file);
    }
  }

  // Handle favicon file upload
  onFaviconChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      const file = input.files[0];

      // Read file as data URL
      const reader = new FileReader();
      reader.onload = () => {
        this.settings.appearance.favicon = reader.result as string;
      };
      reader.readAsDataURL(file);
    }
  }

  // Handle OG image file upload
  onOgImageChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      const file = input.files[0];

      // Read file as data URL
      const reader = new FileReader();
      reader.onload = () => {
        this.settings.seo.ogImage = reader.result as string;
      };
      reader.readAsDataURL(file);
    }
  }
}
