import { Component, OnInit } from '@angular/core';
import { Footer } from '../../models/footer';
import { FooterService } from '../../services/footer.service';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.css']
})
export class FooterComponent implements OnInit {
  footer: Footer = {
    logo: 'assets/images/resources/footer-logo.png', // Original TechGuru footer logo
    description: 'TechGuru is your trusted partner for all IT solutions and services. We provide cutting-edge technology solutions to help your business grow and succeed in the digital world.',
    address: '123 Tech Street, Silicon Valley, CA 94043',
    phone: '(123) 456-7890',
    email: 'info@techguru.com',
    socialLinks: [
      { platform: 'twitter', url: 'https://twitter.com/' },
      { platform: 'facebook', url: 'https://facebook.com/' },
      { platform: 'instagram', url: 'https://instagram.com/' },
      { platform: 'linkedin', url: 'https://linkedin.com/' }
    ],
    quickLinks: [
      { text: 'About Us', url: '/about' },
      { text: 'Services', url: '/services' },
      { text: 'Portfolio', url: '/portfolio' },
      { text: 'Contact', url: '/contact' },
      { text: 'Login', url: '/login' }
    ],
    services: [
      { text: 'IT Consulting', url: '/services' },
      { text: 'Software Development', url: '/services' },
      { text: 'Cloud Solutions', url: '/services' },
      { text: 'Cybersecurity', url: '/services' },
      { text: 'Network Infrastructure', url: '/services' }
    ]
    // Copyright removed as requested
  };
  loading = false; // Set to false by default to show the fallback content
  error = false;
  currentYear = new Date().getFullYear();

  constructor(private footerService: FooterService) { }

  ngOnInit(): void {
    this.loadFooter();
  }

  loadFooter(): void {
    // Skip API call for now since the endpoint doesn't exist
    // Just use the default footer data
    this.loading = false;

    /* Commented out until API endpoint is available
    this.footerService.getFooter().subscribe({
      next: (data) => {
        if (data) {
          this.footer = data;
        }
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading footer data:', err);
        this.loading = false;
        // Don't set error to true so we don't show the error message
      }
    });
    */
  }
}
