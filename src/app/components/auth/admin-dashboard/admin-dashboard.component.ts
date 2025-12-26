import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { DashboardService, DashboardStats } from '../../../services/dashboard.service';
import { AuthService } from '../../../services/auth.service';
import { User } from '../../../models/user';
import { ContactService } from '../../../services/contact.service';
import { ServiceListService } from '../../../services/service-list.service';
import { TestimonialService } from '../../../services/testimonial.service';
import { PortfolioService } from '../../../services/portfolio.service';
import { Contact } from '../../../models/contact';
import { Service } from '../../../models/service';
import { Testimonial } from '../../../models/testimonial';
import { Portfolio } from '../../../models/portfolio';

@Component({
  selector: 'app-admin-dashboard',
  templateUrl: './admin-dashboard.component.html',
  styleUrls: [
    '../../../../assets/css/bootstrap.min.css',
    '../../../../assets/css/theme.min.css',
    '../../../../assets/vendors/css/vendors.min.css',
    '../../../../assets/vendors/css/daterangepicker.min.css'
  ],
  styles: [`
    /* Main Dashboard Layout */
    .admin-dashboard {
      display: grid;
      grid-template-columns: 60px 1fr;
      min-height: 100vh;
      background: #0f1726;
      color: #fff;
      font-family: 'Poppins', sans-serif;
    }

    .dark-theme {
      --primary-color: #3498db;
      --secondary-color: #2ecc71;
      --danger-color: #e74c3c;
      --warning-color: #f39c12;
      --success-color: #2ecc71;
      --info-color: #3498db;
      --dark-bg: #0f1726;
      --card-bg: #1a2234;
      --border-color: #2a3446;
      --text-color: #fff;
      --text-muted: #8a99b5;
      --sidebar-bg: #1a2234;
    }

    /* Sidebar Styles */
    .dashboard-sidebar {
      background: var(--sidebar-bg);
      color: #fff;
      height: 100vh;
      position: fixed;
      width: 60px;
      z-index: 100;
      box-shadow: 0 0 20px rgba(0, 0, 0, 0.1);
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 15px 0;
    }

    .sidebar-header {
      padding: 10px 0;
      margin-bottom: 30px;
      width: 100%;
      display: flex;
      justify-content: center;
    }

    .logo-icon {
      width: 40px;
      height: 40px;
      background-color: var(--primary-color);
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: bold;
      font-size: 20px;
    }

    .sidebar-menu {
      list-style: none;
      padding: 0;
      margin: 0;
      width: 100%;
      display: flex;
      flex-direction: column;
      align-items: center;
    }

    .sidebar-menu li {
      margin-bottom: 15px;
      width: 100%;
      display: flex;
      justify-content: center;
    }

    .sidebar-menu li a {
      color: var(--text-muted);
      text-decoration: none;
      display: flex;
      align-items: center;
      justify-content: center;
      width: 40px;
      height: 40px;
      border-radius: 8px;
      transition: all 0.3s ease;
    }

    .sidebar-menu li a:hover {
      background-color: rgba(52, 152, 219, 0.1);
      color: var(--primary-color);
    }

    .sidebar-menu li a i {
      font-size: 20px;
    }

    .sidebar-menu li.logout-item {
      margin-top: auto;
    }

    /* Main Content Area */
    .dashboard-content {
      margin-left: 60px;
      padding: 0;
      width: calc(100% - 60px);
      background-color: var(--dark-bg);
    }

    /* Header */
    .dashboard-header {
      background: var(--card-bg);
      padding: 15px 20px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
      position: sticky;
      top: 0;
      z-index: 99;
      border-bottom: 1px solid var(--border-color);
    }

    .header-left {
      display: flex;
      align-items: center;
      gap: 15px;
    }

    .menu-toggle {
      background: transparent;
      border: none;
      color: var(--text-color);
      font-size: 20px;
      cursor: pointer;
      padding: 0;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .mega-menu-button {
      background-color: var(--card-bg);
      border: 1px solid var(--border-color);
      border-radius: 5px;
      padding: 8px 15px;
      color: var(--text-color);
      font-size: 12px;
      font-weight: 600;
      letter-spacing: 1px;
    }

    .header-actions {
      display: flex;
      align-items: center;
      gap: 15px;
    }

    .search-button,
    .language-selector,
    .fullscreen-button,
    .theme-toggle,
    .notification-bell {
      cursor: pointer;
      color: var(--text-muted);
      font-size: 18px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .search-button:hover,
    .language-selector:hover,
    .fullscreen-button:hover,
    .theme-toggle:hover,
    .notification-bell:hover {
      color: var(--text-color);
    }

    .notification-bell {
      position: relative;
    }

    .notification-bell .badge {
      position: absolute;
      top: -5px;
      right: -5px;
      background: var(--danger-color);
      color: #fff;
      width: 18px;
      height: 18px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 10px;
      font-weight: 600;
    }

    .user-profile {
      width: 36px;
      height: 36px;
      border-radius: 50%;
      overflow: hidden;
      cursor: pointer;
    }

    .user-profile img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    /* Stats Cards */
    .stats-cards {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 20px;
      padding: 20px;
    }

    .stat-card {
      background: var(--card-bg);
      border-radius: 10px;
      box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
      padding: 20px;
      transition: all 0.3s;
      border: 1px solid var(--border-color);
      position: relative;
      overflow: hidden;
    }

    .stat-info {
      position: relative;
      z-index: 2;
    }

    .stat-percentage {
      display: block;
      font-size: 16px;
      font-weight: 600;
      color: var(--text-color);
      margin-bottom: 5px;
    }

    .stat-period {
      display: block;
      font-size: 12px;
      color: var(--text-muted);
    }

    .stat-chart {
      position: relative;
      height: 60px;
      margin-top: 10px;
    }

    .stat-chart svg {
      width: 100%;
      height: 100%;
    }

    .blue-chart path {
      fill: rgba(52, 152, 219, 0.2);
      stroke: #3498db;
    }

    .green-chart path {
      fill: rgba(46, 204, 113, 0.2);
      stroke: #2ecc71;
    }

    .red-chart path {
      fill: rgba(231, 76, 60, 0.2);
      stroke: #e74c3c;
    }

    /* Dashboard Sections */
    .dashboard-sections {
      padding: 20px;
    }

    .dashboard-section {
      background: var(--card-bg);
      border-radius: 10px;
      box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
      margin-bottom: 20px;
      border: 1px solid var(--border-color);
      overflow: hidden;
    }

    .section-header {
      padding: 20px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      border-bottom: 1px solid var(--border-color);
    }

    .section-header h2 {
      margin: 0;
      font-size: 18px;
      font-weight: 600;
      color: var(--text-color);
    }

    .section-actions {
      display: flex;
      gap: 10px;
    }

    .btn-action {
      background: transparent;
      border: none;
      color: var(--text-muted);
      cursor: pointer;
      font-size: 18px;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 0;
    }

    .btn-action:hover {
      color: var(--text-color);
    }

    /* Leads Overview */
    .leads-overview {
      padding: 20px;
      display: flex;
      gap: 30px;
    }

    .leads-chart {
      flex: 1;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .donut-chart {
      width: 200px;
      height: 200px;
    }

    .donut-chart svg {
      width: 100%;
      height: 100%;
    }

    .leads-stats {
      flex: 1;
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 15px;
    }

    .lead-stat-item {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .lead-stat-dot {
      width: 12px;
      height: 12px;
      border-radius: 50%;
    }

    .lead-stat-dot.new {
      background-color: #3454d1;
    }

    .lead-stat-dot.contacted {
      background-color: #0d519e;
    }

    .lead-stat-dot.qualified {
      background-color: #1976d2;
    }

    .lead-stat-dot.working {
      background-color: #1e88e5;
    }

    .lead-stat-dot.customer {
      background-color: #2196f3;
    }

    .lead-stat-dot.proposal {
      background-color: #42a5f5;
    }

    .lead-stat-label {
      font-size: 14px;
      color: var(--text-color);
    }

    .lead-stat-count {
      font-size: 12px;
      color: var(--text-muted);
    }

    /* Main Content */
    .dashboard-main-content {
      padding: 0 30px 30px;
    }

    /* Content Rows and Columns */
    .content-row {
      display: flex;
      gap: 20px;
      margin-bottom: 20px;
    }

    .content-col {
      flex: 1;
    }

    .content-col.col-8 {
      flex: 8;
    }

    .content-col.col-4 {
      flex: 4;
    }

    /* Dashboard Cards */
    .dashboard-card {
      background: #fff;
      border-radius: 10px;
      box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
      overflow: hidden;
      margin-bottom: 20px;
    }

    .dashboard-card .card-header {
      padding: 20px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      border-bottom: 1px solid #f0f0f0;
    }

    .dashboard-card .card-header h3 {
      margin: 0;
      font-size: 18px;
      font-weight: 600;
      color: #333;
    }

    .dashboard-card .card-actions {
      display: flex;
      gap: 10px;
    }

    .btn-action {
      width: 36px;
      height: 36px;
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: #f5f7fa;
      border: none;
      color: #7f8c8d;
      cursor: pointer;
      transition: all 0.3s;
    }

    .btn-action:hover {
      background: #e0e0e0;
      color: #333;
    }

    .dashboard-card .card-body {
      padding: 20px;
    }

    .dashboard-card .card-footer {
      padding: 15px 20px;
      border-top: 1px solid #f0f0f0;
      display: flex;
      justify-content: flex-end;
    }

    /* Chart Card */
    .chart-card .chart-container {
      height: 300px;
      position: relative;
    }

    .chart-placeholder {
      height: 100%;
      display: flex;
      align-items: flex-end;
      justify-content: space-around;
      padding: 0 20px;
    }

    .chart-bars {
      display: flex;
      align-items: flex-end;
      justify-content: space-around;
      width: 100%;
      height: 100%;
    }

    .chart-bar {
      width: 40px;
      background: linear-gradient(to top, #3498db, #2980b9);
      border-radius: 5px 5px 0 0;
      transition: all 0.3s;
    }

    .chart-bar:hover {
      background: linear-gradient(to top, #2ecc71, #27ae60);
      transform: scaleY(1.05);
    }

    /* Leads Table */
    .leads-table {
      width: 100%;
      padding: 0 20px;
    }

    .leads-table table {
      width: 100%;
      border-collapse: collapse;
    }

    .leads-table th {
      text-align: left;
      padding: 15px 10px;
      font-size: 12px;
      font-weight: 600;
      color: var(--text-muted);
      border-bottom: 1px solid var(--border-color);
      text-transform: uppercase;
      letter-spacing: 1px;
    }

    .leads-table td {
      padding: 15px 10px;
      border-bottom: 1px solid var(--border-color);
      color: var(--text-color);
      font-size: 14px;
    }

    .leads-table tr:last-child td {
      border-bottom: none;
    }

    .user-info {
      display: flex;
      align-items: center;
      gap: 15px;
    }

    .user-avatar {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      overflow: hidden;
    }

    .user-avatar img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .user-details h4 {
      margin: 0 0 5px;
      font-size: 14px;
      font-weight: 600;
      color: var(--text-color);
    }

    .user-details p {
      margin: 0;
      font-size: 12px;
      color: var(--text-muted);
    }

    .status-badge {
      display: inline-block;
      padding: 5px 10px;
      border-radius: 20px;
      font-size: 12px;
      font-weight: 600;
    }

    .status-badge.completed {
      background-color: rgba(46, 204, 113, 0.2);
      color: #2ecc71;
    }

    .status-badge.in-progress {
      background-color: rgba(52, 152, 219, 0.2);
      color: #3498db;
    }

    .status-badge.not-interested {
      background-color: rgba(243, 156, 18, 0.2);
      color: #f39c12;
    }

    /* Pagination */
    .pagination {
      padding: 20px;
      display: flex;
      justify-content: center;
    }

    .pagination ul {
      display: flex;
      list-style: none;
      padding: 0;
      margin: 0;
      gap: 5px;
    }

    .pagination li a {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 36px;
      height: 36px;
      border-radius: 8px;
      background-color: var(--card-bg);
      border: 1px solid var(--border-color);
      color: var(--text-muted);
      text-decoration: none;
      font-size: 14px;
      transition: all 0.3s;
    }

    .pagination li a:hover {
      background-color: rgba(52, 152, 219, 0.1);
      color: var(--primary-color);
    }

    .pagination li a.active {
      background-color: var(--primary-color);
      color: #fff;
      border-color: var(--primary-color);
    }

    .pagination li a.pagination-dots {
      border: none;
      background: transparent;
    }

    .pagination li a.pagination-arrow {
      font-size: 18px;
    }

    .activity-item:last-child {
      border-bottom: none;
      padding-bottom: 0;
    }

    .activity-icon {
      width: 40px;
      height: 40px;
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-right: 15px;
      color: #fff;
    }

    .activity-icon.new-user {
      background: linear-gradient(135deg, #3498db, #2980b9);
    }

    .activity-icon.message {
      background: linear-gradient(135deg, #e74c3c, #c0392b);
    }

    .activity-icon.service {
      background: linear-gradient(135deg, #2ecc71, #27ae60);
    }

    .activity-icon.testimonial {
      background: linear-gradient(135deg, #f1c40f, #f39c12);
    }

    .activity-content p {
      margin: 0 0 5px;
      font-weight: 500;
      color: #333;
    }

    .activity-time {
      font-size: 12px;
      color: #7f8c8d;
    }

    /* User List */
    .user-list {
      display: flex;
      flex-direction: column;
      gap: 15px;
    }

    .user-item {
      display: flex;
      align-items: center;
      padding-bottom: 15px;
      border-bottom: 1px solid #f0f0f0;
    }

    .user-item:last-child {
      border-bottom: none;
      padding-bottom: 0;
    }

    .user-item .user-avatar {
      margin-right: 15px;
    }

    .user-item .user-info {
      flex: 1;
    }

    .user-item .user-info h4 {
      margin: 0 0 5px;
      font-size: 16px;
      font-weight: 600;
      color: #333;
    }

    .user-item .user-info p {
      margin: 0;
      font-size: 13px;
      color: #7f8c8d;
    }

    .user-status {
      padding: 5px 10px;
      border-radius: 20px;
      font-size: 12px;
      font-weight: 600;
    }

    .user-status.active {
      background: rgba(46, 204, 113, 0.1);
      color: #2ecc71;
    }

    .user-status.inactive {
      background: rgba(231, 76, 60, 0.1);
      color: #e74c3c;
    }

    /* Message List */
    .message-list {
      display: flex;
      flex-direction: column;
      gap: 15px;
    }

    .message-item {
      display: flex;
      align-items: flex-start;
      padding-bottom: 15px;
      border-bottom: 1px solid #f0f0f0;
    }

    .message-item:last-child {
      border-bottom: none;
      padding-bottom: 0;
    }

    .message-avatar {
      width: 50px;
      height: 50px;
      border-radius: 50%;
      background: #3498db;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #fff;
      font-weight: 600;
      font-size: 20px;
      margin-right: 15px;
    }

    .message-content {
      flex: 1;
    }

    .message-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 5px;
    }

    .message-header h4 {
      margin: 0;
      font-size: 16px;
      font-weight: 600;
      color: #333;
    }

    .message-date {
      font-size: 12px;
      color: #7f8c8d;
    }

    .message-subject {
      margin: 0 0 5px;
      font-weight: 500;
      color: #333;
    }

    .message-preview {
      margin: 0;
      font-size: 13px;
      color: #7f8c8d;
      line-height: 1.5;
    }

    .message-actions {
      display: flex;
      gap: 5px;
      margin-left: 10px;
    }

    .no-messages {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 30px 0;
      color: #7f8c8d;
    }

    .no-messages i {
      font-size: 40px;
      margin-bottom: 10px;
      opacity: 0.5;
    }

    /* Data Table */
    .table-responsive {
      overflow-x: auto;
    }

    .data-table {
      width: 100%;
      border-collapse: collapse;
    }

    .data-table thead th {
      padding: 15px;
      text-align: left;
      font-weight: 600;
      color: #7f8c8d;
      border-bottom: 1px solid #f0f0f0;
    }

    .data-table tbody td {
      padding: 15px;
      border-bottom: 1px solid #f0f0f0;
      color: #333;
    }

    .data-table tbody tr:last-child td {
      border-bottom: none;
    }

    .data-table tbody tr:hover {
      background: #f9f9f9;
    }

    .table-actions {
      display: flex;
      gap: 5px;
    }

    /* Buttons */
    .btn {
      padding: 10px 20px;
      border-radius: 8px;
      font-weight: 500;
      font-size: 14px;
      transition: all 0.3s;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
    }

    .btn-sm {
      padding: 8px 15px;
      font-size: 13px;
    }

    .btn-primary {
      background: #3498db;
      color: #fff;
      border: none;
    }

    .btn-primary:hover {
      background: #2980b9;
    }

    .btn-outline-primary {
      background: transparent;
      color: #3498db;
      border: 1px solid #3498db;
    }

    .btn-outline-primary:hover {
      background: rgba(52, 152, 219, 0.1);
    }

    /* Responsive Styles */
    @media (max-width: 992px) {
      .stats-cards {
        grid-template-columns: repeat(2, 1fr);
      }

      .leads-overview {
        flex-direction: column;
      }

      .leads-chart, .leads-stats {
        width: 100%;
      }
    }

    @media (max-width: 768px) {
      .admin-dashboard {
        grid-template-columns: 1fr;
      }

      .dashboard-sidebar {
        width: 100%;
        height: auto;
        position: fixed;
        bottom: 0;
        left: 0;
        top: auto;
        z-index: 1000;
        flex-direction: row;
        padding: 10px;
      }

      .sidebar-header {
        display: none;
      }

      .sidebar-menu {
        flex-direction: row;
        justify-content: space-around;
        margin: 0;
      }

      .sidebar-menu li {
        margin-bottom: 0;
      }

      .sidebar-menu li.logout-item {
        margin-top: 0;
      }

      .dashboard-content {
        margin-left: 0;
        width: 100%;
        padding-bottom: 70px;
      }

      .stats-cards {
        grid-template-columns: 1fr;
      }

      .leads-stats {
        grid-template-columns: repeat(2, 1fr);
      }
    }
  `]
})
export class AdminDashboardComponent implements OnInit {
  stats: DashboardStats | null = null;
  loading = {
    dashboard: true,
    services: true,
    contacts: true,
    testimonials: true,
    portfolio: true
  };
  error = '';
  currentUser: User | null = null;

  // Data collections
  contacts: Contact[] = [];
  services: Service[] = [];
  testimonials: Testimonial[] = [];
  portfolioItems: Portfolio[] = [];

  // Active tab
  activeTab = 'dashboard';

  constructor(
    private dashboardService: DashboardService,
    private authService: AuthService,
    private contactService: ContactService,
    private serviceService: ServiceListService,
    private testimonialService: TestimonialService,
    private portfolioService: PortfolioService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.currentUser = this.authService.getCurrentUser();
    this.loadAllData();
  }

  loadAllData(): void {
    this.loadDashboardData();
    this.loadServices();
    this.loadContacts();
    this.loadTestimonials();
    this.loadPortfolio();
  }

  loadDashboardData(): void {
    this.loading.dashboard = true;
    this.error = '';

    this.dashboardService.getStats().subscribe({
      next: (data) => {
        this.stats = data;
        this.loading.dashboard = false;
      },
      error: (err) => {
        console.error('Error loading dashboard data:', err);
        this.error = 'Failed to load dashboard data. Please try again.';
        this.loading.dashboard = false;
      }
    });
  }

  loadServices(): void {
    this.loading.services = true;

    this.serviceService.getServices().subscribe({
      next: (data) => {
        this.services = data;
        this.loading.services = false;
      },
      error: (err) => {
        console.error('Error loading services:', err);
        this.loading.services = false;
      }
    });
  }

  loadContacts(): void {
    this.loading.contacts = true;

    this.contactService.getContactSubmissions().subscribe({
      next: (data) => {
        this.contacts = data;
        this.loading.contacts = false;
      },
      error: (err) => {
        console.error('Error loading contacts:', err);
        this.loading.contacts = false;
      }
    });
  }

  loadTestimonials(): void {
    this.loading.testimonials = true;

    this.testimonialService.getTestimonials().subscribe({
      next: (data) => {
        this.testimonials = data;
        this.loading.testimonials = false;
      },
      error: (err) => {
        console.error('Error loading testimonials:', err);
        this.loading.testimonials = false;
      }
    });
  }

  loadPortfolio(): void {
    this.loading.portfolio = true;

    this.portfolioService.getPortfolioItems().subscribe({
      next: (data) => {
        this.portfolioItems = data;
        this.loading.portfolio = false;
      },
      error: (err) => {
        console.error('Error loading portfolio items:', err);
        this.loading.portfolio = false;
      }
    });
  }

  setActiveTab(tab: string): void {
    this.activeTab = tab;
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
