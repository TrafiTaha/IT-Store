import { Component, OnInit } from '@angular/core';
import { About } from '../../models/about';
import { AboutService } from '../../services/about.service';

@Component({
  selector: 'app-about',
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.css']
})
export class AboutComponent implements OnInit {
  about: About = {
    title: 'About TechGuru',
    subtitle: 'Your Trusted IT Partner',
    description: 'TechGuru is a leading IT solutions provider with over 10 years of experience in delivering cutting-edge technology services to businesses of all sizes.',
    mission: 'Our mission is to empower businesses through innovative technology solutions that drive growth and efficiency.',
    vision: 'To be the most trusted technology partner for businesses worldwide, known for our expertise, reliability, and customer-centric approach.',
    image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=2070&auto=format&fit=crop',
    features: [
      'Expert IT Consulting',
      'Custom Software Development',
      'Cloud Solutions',
      'Cybersecurity Services',
      'Network Infrastructure'
    ],
    stats: [
      { value: '10+', label: 'Years Experience' },
      { value: '500+', label: 'Happy Clients' },
      { value: '100+', label: 'IT Professionals' },
      { value: '24/7', label: 'Support' }
    ]
  };
  loading = false; // Set to false by default to show the fallback content
  error = false;

  constructor(private aboutService: AboutService) { }

  ngOnInit(): void {
    // Try to load from API but use fallback data if it fails
    this.loadAbout();
  }

  loadAbout(): void {
    // Set loading to true initially
    this.loading = true;

    // Skip API call for now and use fallback data
    setTimeout(() => {
      this.loading = false;
      this.error = false;
      console.log('Using fallback about data');
    }, 300);

    /* Commented out until API endpoint is available
    this.aboutService.getAbout().subscribe({
      next: (data) => {
        if (data) {
          this.about = data;
        }
        this.loading = false;
        this.error = false; // Reset error state on success
      },
      error: (err) => {
        console.error('Error loading about data:', err);
        // Just use the fallback data defined in the component
        this.loading = false;
        this.error = false; // Don't show error message, use fallback data
      }
    });
    */
  }
}
