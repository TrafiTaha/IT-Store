import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError, tap, map } from 'rxjs/operators';
import { environment } from '../../environments/environment';

// Settings interfaces
export interface BusinessHours {
  isOpen: boolean;
  openTime: string;
  closeTime: string;
}

export interface GeneralSettings {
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

export interface AppearanceSettings {
  defaultTheme: 'light' | 'dark';
  primaryColor: string;
  customCss: string;
  logo: string;
  favicon: string;
}

export interface SeoSettings {
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  robotsTxt: string;
  googleAnalyticsId: string;
}

export interface NotificationSettings {
  newUser: boolean;
  newMessage: boolean;
  newOrder: boolean;
  browserNotifications: boolean;
  email: string;
}

export interface BackupSettings {
  frequency: 'daily' | 'weekly' | 'monthly';
  dayOfWeek: string;
  dayOfMonth: string;
  time: string;
  sendNotification: boolean;
}

export interface Settings {
  general: GeneralSettings;
  appearance: AppearanceSettings;
  seo: SeoSettings;
  notifications: NotificationSettings;
  backup: BackupSettings;
}

export interface Backup {
  _id?: string;
  date: Date;
  size: string;
  type: string;
  path: string;
  filename: string;
  createdBy?: string;
}

@Injectable({
  providedIn: 'root'
})
export class SettingsService {
  private apiUrl = environment.apiUrl;
  private defaultSettings: Settings = {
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

  constructor(private http: HttpClient) { }

  // Get all settings
  getSettings(): Observable<Settings> {
    // Try to get from localStorage first
    const savedSettings = localStorage.getItem('site-settings');
    if (savedSettings) {
      try {
        return of(JSON.parse(savedSettings));
      } catch (error) {
        console.error('Error parsing saved settings:', error);
      }
    }

    // If not in localStorage or API is available, try to get from API
    if (this.apiUrl) {
      return this.http.get<{ success: boolean, data: Settings }>(`${this.apiUrl}/settings`)
        .pipe(
          tap(response => {
            if (response && response.success && response.data) {
              // Save to localStorage for offline access
              localStorage.setItem('site-settings', JSON.stringify(response.data));
            }
          }),
          catchError(error => {
            console.error('Error getting settings from API:', error);
            return of({ success: true, data: this.defaultSettings });
          }),
          // Extract data from response
          map(response => response.data)
        );
    }

    // If no API or localStorage, return default settings
    return of(this.defaultSettings);
  }

  // Update general settings
  updateGeneralSettings(settings: GeneralSettings): Observable<any> {
    // Save to localStorage
    const savedSettings = localStorage.getItem('site-settings');
    let allSettings: Settings;

    if (savedSettings) {
      try {
        allSettings = JSON.parse(savedSettings);
        allSettings.general = settings;
      } catch (error) {
        console.error('Error parsing saved settings:', error);
        allSettings = { ...this.defaultSettings, general: settings };
      }
    } else {
      allSettings = { ...this.defaultSettings, general: settings };
    }

    localStorage.setItem('site-settings', JSON.stringify(allSettings));

    // If API is available, save to API
    if (this.apiUrl) {
      return this.http.post<{ success: boolean, message: string }>(`${this.apiUrl}/settings/general`, settings);
    }

    // If no API, return success
    return of({ success: true, message: 'General settings updated successfully' });
  }

  // Update appearance settings
  updateAppearanceSettings(settings: AppearanceSettings): Observable<any> {
    // Save to localStorage
    const savedSettings = localStorage.getItem('site-settings');
    let allSettings: Settings;

    if (savedSettings) {
      try {
        allSettings = JSON.parse(savedSettings);
        allSettings.appearance = settings;
      } catch (error) {
        console.error('Error parsing saved settings:', error);
        allSettings = { ...this.defaultSettings, appearance: settings };
      }
    } else {
      allSettings = { ...this.defaultSettings, appearance: settings };
    }

    localStorage.setItem('site-settings', JSON.stringify(allSettings));

    // Save theme preference
    localStorage.setItem('dashboard-theme', settings.defaultTheme);

    // If API is available, save to API
    if (this.apiUrl) {
      return this.http.post<{ success: boolean, message: string }>(`${this.apiUrl}/settings/appearance`, settings);
    }

    // If no API, return success
    return of({ success: true, message: 'Appearance settings updated successfully' });
  }

  // Update SEO settings
  updateSeoSettings(settings: SeoSettings): Observable<any> {
    // Save to localStorage
    const savedSettings = localStorage.getItem('site-settings');
    let allSettings: Settings;

    if (savedSettings) {
      try {
        allSettings = JSON.parse(savedSettings);
        allSettings.seo = settings;
      } catch (error) {
        console.error('Error parsing saved settings:', error);
        allSettings = { ...this.defaultSettings, seo: settings };
      }
    } else {
      allSettings = { ...this.defaultSettings, seo: settings };
    }

    localStorage.setItem('site-settings', JSON.stringify(allSettings));

    // If API is available, save to API
    if (this.apiUrl) {
      return this.http.post<{ success: boolean, message: string }>(`${this.apiUrl}/settings/seo`, settings);
    }

    // If no API, return success
    return of({ success: true, message: 'SEO settings updated successfully' });
  }

  // Update notification settings
  updateNotificationSettings(settings: NotificationSettings): Observable<any> {
    // Save to localStorage
    const savedSettings = localStorage.getItem('site-settings');
    let allSettings: Settings;

    if (savedSettings) {
      try {
        allSettings = JSON.parse(savedSettings);
        allSettings.notifications = settings;
      } catch (error) {
        console.error('Error parsing saved settings:', error);
        allSettings = { ...this.defaultSettings, notifications: settings };
      }
    } else {
      allSettings = { ...this.defaultSettings, notifications: settings };
    }

    localStorage.setItem('site-settings', JSON.stringify(allSettings));

    // If API is available, save to API
    if (this.apiUrl) {
      return this.http.post<{ success: boolean, message: string }>(`${this.apiUrl}/settings/notifications`, settings);
    }

    // If no API, return success
    return of({ success: true, message: 'Notification settings updated successfully' });
  }

  // Update backup settings
  updateBackupSettings(settings: BackupSettings): Observable<any> {
    // Save to localStorage
    const savedSettings = localStorage.getItem('site-settings');
    let allSettings: Settings;

    if (savedSettings) {
      try {
        allSettings = JSON.parse(savedSettings);
        allSettings.backup = settings;
      } catch (error) {
        console.error('Error parsing saved settings:', error);
        allSettings = { ...this.defaultSettings, backup: settings };
      }
    } else {
      allSettings = { ...this.defaultSettings, backup: settings };
    }

    localStorage.setItem('site-settings', JSON.stringify(allSettings));

    // If API is available, save to API
    if (this.apiUrl) {
      return this.http.post<{ success: boolean, message: string }>(`${this.apiUrl}/settings/backup`, settings);
    }

    // If no API, return success
    return of({ success: true, message: 'Backup settings updated successfully' });
  }
}
