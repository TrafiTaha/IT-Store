import { Component, OnInit, ViewChild, QueryList, ViewChildren } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { AuthService } from '../../../services/auth.service';
import { User, UserRole } from '../../../models/user';
import { environment } from '../../../../environments/environment';
import { finalize } from 'rxjs/operators';
import { forkJoin } from 'rxjs';
import { ChartConfiguration, ChartData, ChartType } from 'chart.js';
import { BaseChartDirective } from 'ng2-charts';
import { DashboardService } from '../../../services/dashboard.service';
import { Service } from '../../../services/dashboard.service';
import { MessageService, Message } from '../../../services/message.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  // Make UserRole available in the template
  UserRole = UserRole;

  @ViewChildren(BaseChartDirective) charts!: QueryList<BaseChartDirective>;

  @ViewChild('salesChart') salesChart?: BaseChartDirective;
  @ViewChild('userChart') userChart?: BaseChartDirective;
  @ViewChild('categoryChart') categoryChart?: BaseChartDirective;

  currentUser: User | null = null;
  users: User[] = [];
  services: Service[] = [];

  // Chart data
  currentChartPeriod: 'week' | 'month' | 'year' = 'week';

  // Sales Chart
  salesChartData: ChartData<'line'> = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        data: [1200, 1900, 1500, 2100, 1800, 2500, 2200],
        label: 'Sales ($)',
        backgroundColor: (context) => {
          const ctx = context.chart.ctx;
          const gradient = ctx.createLinearGradient(0, 0, 0, 350);
          gradient.addColorStop(0, 'rgba(67, 56, 202, 0.2)');
          gradient.addColorStop(1, 'rgba(67, 56, 202, 0.02)');
          return gradient;
        },
        borderColor: '#4338ca',
        pointBackgroundColor: '#4338ca',
        pointBorderColor: '#fff',
        pointHoverBackgroundColor: '#fff',
        pointHoverBorderColor: '#3730a3',
        borderWidth: 3,
        pointRadius: 5,
        pointHoverRadius: 7,
        fill: 'origin',
      }
    ]
  };

  salesChartOptions: ChartConfiguration['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      x: {
        grid: {
          display: false
        },
        ticks: {
          font: {
            size: 12,
            weight: '500'
          },
          color: '#64748b'
        }
      },
      y: {
        beginAtZero: true,
        grid: {
          color: 'rgba(0, 0, 0, 0.05)',
          drawBorder: false
        },
        ticks: {
          font: {
            size: 12,
            weight: '500'
          },
          color: '#64748b',
          padding: 10
        }
      }
    },
    plugins: {
      legend: {
        display: false
      },
      tooltip: {
        mode: 'index',
        intersect: false,
        backgroundColor: '#ffffff',
        titleColor: '#0f172a',
        bodyColor: '#334155',
        borderColor: '#4338ca',
        borderWidth: 1,
        padding: 12,
        cornerRadius: 8,
        titleFont: {
          size: 14,
          weight: 'bold'
        },
        bodyFont: {
          size: 13,
          weight: '600'
        },
        displayColors: false,
        callbacks: {
          label: function(context) {
            return `$${context.raw}`;
          }
        }
      }
    },
    elements: {
      line: {
        tension: 0.4
      },
      point: {
        hoverBorderWidth: 2
      }
    },
    animation: {
      duration: 1500,
      easing: 'easeOutQuart'
    },
    hover: {
      mode: 'nearest',
      intersect: false
    }
  };

  // User Distribution Chart
  userChartData: ChartData<'doughnut'> = {
    labels: ['Admin', 'Regular Users'],
    datasets: [
      {
        data: [1, 2], // Default values to ensure chart renders
        backgroundColor: [
          '#4338ca',
          '#3b82f6'
        ],
        hoverBackgroundColor: [
          '#3730a3',
          '#2563eb'
        ],
        borderWidth: 3,
        borderColor: '#ffffff',
        hoverBorderWidth: 4,
        hoverOffset: 8
      }
    ]
  };

  userChartOptions: ChartConfiguration['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      },
      tooltip: {
        backgroundColor: 'rgba(255, 255, 255, 0.95)',
        titleColor: '#1e293b',
        bodyColor: '#475569',
        borderColor: 'rgba(79, 70, 229, 0.3)',
        borderWidth: 1,
        padding: 12,
        cornerRadius: 8,
        titleFont: {
          size: 14,
          weight: 'bold'
        },
        bodyFont: {
          size: 13
        },
        displayColors: true,
        boxWidth: 12,
        boxHeight: 12,
        boxPadding: 3,
        usePointStyle: true
      }
    },
    animation: {
      duration: 1500,
      easing: 'easeOutQuart'
    }
  };

  // Category Chart
  categoryChartData: ChartData<'bar'> = {
    labels: ['Laptops', 'Monitors', 'Accessories', 'Networking', 'Storage'],
    datasets: [
      {
        data: [35, 28, 22, 15, 12],
        backgroundColor: [
          '#4338ca',
          '#3b82f6',
          '#0ea5e9',
          '#f59e0b',
          '#10b981'
        ],
        borderColor: [
          '#3730a3',
          '#2563eb',
          '#0284c7',
          '#d97706',
          '#059669'
        ],
        borderWidth: 2,
        borderRadius: 6,
        hoverBorderWidth: 3
      }
    ]
  };

  categoryChartOptions: ChartConfiguration['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    indexAxis: 'y',
    scales: {
      x: {
        beginAtZero: true,
        grid: {
          display: false,
          drawBorder: false
        },
        ticks: {
          font: {
            size: 12,
            weight: '500'
          },
          color: '#64748b',
          padding: 10
        }
      },
      y: {
        grid: {
          display: false,
          drawBorder: false
        },
        ticks: {
          font: {
            size: 12,
            weight: '500'
          },
          color: '#64748b',
          padding: 10
        }
      }
    },
    plugins: {
      legend: {
        display: false
      },
      tooltip: {
        backgroundColor: 'rgba(255, 255, 255, 0.95)',
        titleColor: '#1e293b',
        bodyColor: '#475569',
        borderColor: 'rgba(79, 70, 229, 0.3)',
        borderWidth: 1,
        padding: 12,
        cornerRadius: 8,
        titleFont: {
          size: 14,
          weight: 'bold'
        },
        bodyFont: {
          size: 13
        },
        displayColors: true,
        boxWidth: 12,
        boxHeight: 12,
        boxPadding: 3,
        usePointStyle: true
      }
    },
    animation: {
      duration: 1500,
      easing: 'easeOutQuart'
    },
    layout: {
      padding: {
        left: 10,
        right: 10,
        top: 10,
        bottom: 10
      }
    }
  };

  // Loading states
  loadingUsers = false;
  loadingServices = false;
  loadingMessages = false;

  // Debug flag
  debug = true;

  // Error states
  userError = '';
  serviceError = '';
  messageError = '';

  // Messages
  messages: Message[] = [];
  selectedMessage: Message | null = null;

  // Active tab
  activeTab = 'overview';

  // Edit states
  editingUser: User | null = null;
  editingService: Service | null = null;

  // Form visibility
  showNewServiceForm = false;

  // Sidebar state - initially hidden
  showSidebar = false;

  // Theme state - initially light
  isDarkTheme = false;

  // New service form
  newService: Service = {
    _id: '',
    title: '',
    description: '',
    icon: 'icon-technical-support',
    features: ['']
  };

  // Confirmation dialog
  showConfirmDialog = false;
  confirmDialogTitle = '';
  confirmDialogMessage = '';
  confirmDialogAction: () => void = () => {};

  constructor(
    private authService: AuthService,
    private router: Router,
    private http: HttpClient,
    private dashboardService: DashboardService,
    private messageService: MessageService
  ) { }

  ngOnInit(): void {
    this.currentUser = this.authService.getCurrentUser();
    console.log('Current user:', this.currentUser);

    // Load theme preference from localStorage
    const savedTheme = localStorage.getItem('dashboard-theme');
    console.log('Saved theme preference:', savedTheme);

    // Apply theme based on saved preference
    if (savedTheme === 'dark') {
      this.setDarkTheme();
    } else {
      this.setLightTheme();
    }

    // Force theme application after component is fully initialized
    setTimeout(() => {
      if (this.isDarkTheme) {
        this.setDarkTheme(); // Apply dark theme again to ensure it takes effect
      } else {
        this.setLightTheme(); // Apply light theme again to ensure it takes effect
      }
    }, 100);

    // Redirect if not admin - temporarily commented out for testing
    // if (!this.authService.isAdmin()) {
    //   this.router.navigate(['/']);
    // } else {
      console.log('Initializing dashboard...');

      // Initialize with fallback data first to ensure something is displayed
      this.loadFallbackUsers();
      this.loadFallbackServices();

      // Load dashboard data
      this.loadDashboardData();

      // Then try to load from API
      this.loadUsers();
      this.loadServices();
      this.loadMessages();

      // Set a timeout to ensure charts are properly initialized
      setTimeout(() => {
        this.initializeCharts();
      }, 1000);
    // }
  }

  loadDashboardData(): void {
    // Get dashboard stats
    this.dashboardService.getStats().subscribe({
      next: (stats) => {
        console.log('Dashboard stats loaded:', stats);

        // Update user distribution chart
        if (stats.userDistribution) {
          this.userChartData.datasets[0].data = [
            stats.userDistribution.adminCount,
            stats.userDistribution.regularUserCount
          ];
          // Safely update chart if it exists and has been initialized
          if (this.userChart && this.userChart.chart) {
            try {
              this.userChart.update();
            } catch (error) {
              console.log('Could not update user chart, will try again later:', error);
            }
          }
        }

        // Update sales chart
        if (stats.salesData) {
          this.salesChartData.labels = stats.salesData.labels;
          this.salesChartData.datasets[0].data = stats.salesData.data;
          // Safely update chart if it exists and has been initialized
          if (this.salesChart && this.salesChart.chart) {
            try {
              this.salesChart.update();
            } catch (error) {
              console.log('Could not update sales chart, will try again later:', error);
            }
          }
        }

        // Update category chart
        if (stats.categoryDistribution) {
          this.categoryChartData.labels = stats.categoryDistribution.labels;
          this.categoryChartData.datasets[0].data = stats.categoryDistribution.data;
          // Safely update chart if it exists and has been initialized
          if (this.categoryChart && this.categoryChart.chart) {
            try {
              this.categoryChart.update();
            } catch (error) {
              console.log('Could not update category chart, will try again later:', error);
            }
          }
        }
      },
      error: (err) => {
        console.error('Error loading dashboard stats:', err);
      }
    });
  }

  initializeCharts(): void {
    // Wait a bit to ensure charts are rendered
    setTimeout(() => {
      try {
        // Update each chart individually
        if (this.salesChart && this.salesChart.chart) {
          const salesConfig = this.salesChart.chart as any;
          if (salesConfig.options && salesConfig.options.elements && salesConfig.options.elements.line) {
            salesConfig.options.elements.line.tension = 0.4;
          }

          // Add gradient background
          if (salesConfig.data && salesConfig.data.datasets && salesConfig.data.datasets[0]) {
            const ctx = salesConfig.ctx;
            const gradient = ctx.createLinearGradient(0, 0, 0, 350);
            gradient.addColorStop(0, 'rgba(79, 70, 229, 0.4)');
            gradient.addColorStop(1, 'rgba(79, 70, 229, 0.05)');
            salesConfig.data.datasets[0].backgroundColor = gradient;
          }

          try {
            this.salesChart.update();
          } catch (error) {
            console.log('Could not update sales chart during initialization:', error);
          }
        }

        if (this.userChart && this.userChart.chart) {
          const userConfig = this.userChart.chart as any;
          if (userConfig.options) {
            userConfig.options.cutout = '70%';
            userConfig.options.radius = '90%';

            // Add shadow to doughnut chart
            if (userConfig.ctx) {
              userConfig.ctx.shadowColor = 'rgba(0, 0, 0, 0.1)';
              userConfig.ctx.shadowBlur = 10;
              userConfig.ctx.shadowOffsetX = 0;
              userConfig.ctx.shadowOffsetY = 4;
            }
          }
          try {
            this.userChart.update();
          } catch (error) {
            console.log('Could not update user chart during initialization:', error);
          }
        }

        if (this.categoryChart && this.categoryChart.chart) {
          const categoryConfig = this.categoryChart.chart as any;
          if (categoryConfig.options) {
            categoryConfig.options.barPercentage = 0.7;
            categoryConfig.options.categoryPercentage = 0.8;

            // Add shadow to bars
            if (categoryConfig.ctx) {
              categoryConfig.ctx.shadowColor = 'rgba(0, 0, 0, 0.1)';
              categoryConfig.ctx.shadowBlur = 8;
              categoryConfig.ctx.shadowOffsetX = 0;
              categoryConfig.ctx.shadowOffsetY = 4;
            }
          }
          try {
            this.categoryChart.update();
          } catch (error) {
            console.log('Could not update category chart during initialization:', error);
          }
        }

        // Log the charts for debugging
        console.log('Charts initialized with enhanced styling:', {
          salesChart: !!this.salesChart?.chart,
          userChart: !!this.userChart?.chart,
          categoryChart: !!this.categoryChart?.chart
        });
      } catch (error) {
        console.error('Error initializing charts:', error);
      }
    }, 1000); // Wait 1 second to ensure charts are rendered
  }

  // Chart methods
  updateChartPeriod(period: 'week' | 'month' | 'year'): void {
    this.currentChartPeriod = period;

    // Get sales data from the dashboard service
    this.dashboardService.getSalesData(period).subscribe({
      next: (salesData) => {
        // Update chart data
        this.salesChartData.labels = salesData.labels;
        this.salesChartData.datasets[0].data = salesData.data;

        // Update the sales chart directly
        if (this.salesChart && this.salesChart.chart) {
          // Configure the chart
          const chartConfig = this.salesChart.chart as any;
          if (chartConfig.options && chartConfig.options.elements && chartConfig.options.elements.line) {
            chartConfig.options.elements.line.tension = 0.4;
          }

          // Update the chart
          this.salesChart.update();
        }
      },
      error: (err) => {
        console.error(`Error fetching ${period} sales data:`, err);

        // Fallback to static data if API fails
        if (period === 'week') {
          this.salesChartData.labels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
          this.salesChartData.datasets[0].data = [1200, 1900, 1500, 2100, 1800, 2500, 2200];
        } else if (period === 'month') {
          this.salesChartData.labels = ['Week 1', 'Week 2', 'Week 3', 'Week 4'];
          this.salesChartData.datasets[0].data = [7500, 9200, 8700, 10500];
        } else if (period === 'year') {
          this.salesChartData.labels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
          this.salesChartData.datasets[0].data = [
            22000, 24500, 28000, 26500, 30000, 29000,
            32000, 31500, 34000, 36500, 38000, 42000
          ];
        }

        // Update the chart with fallback data
        if (this.salesChart) {
          this.salesChart.update();
        }
      }
    });
  }

  updateUserChartData(): void {
    // Get user distribution from the dashboard service
    this.dashboardService.getUserDistribution().subscribe({
      next: (distribution) => {
        this.userChartData.datasets[0].data = [
          distribution.adminCount,
          distribution.regularUserCount
        ];

        // Update the user chart directly
        if (this.userChart && this.userChart.chart) {
          // Configure the chart
          const chartConfig = this.userChart.chart as any;

          // Set doughnut chart specific options
          if (chartConfig.options) {
            chartConfig.options.cutout = '70%';
            chartConfig.options.radius = '90%';
          }

          // Update the chart
          this.userChart.update();
        }
      },
      error: (err) => {
        console.error('Error fetching user distribution:', err);

        // Fallback to counting from local data if API fails
        const adminCount = this.getAdminCount();
        const regularUserCount = this.getRegularUserCount();

        this.userChartData.datasets[0].data = [adminCount, regularUserCount];

        // Update the chart with fallback data
        if (this.userChart) {
          this.userChart.update();
        }
      }
    });
  }

  getAdminCount(): number {
    return this.users.filter(user => user.role === UserRole.ADMIN).length;
  }

  getRegularUserCount(): number {
    return this.users.filter(user => user.role === UserRole.USER).length;
  }



  // Tab navigation
  setActiveTab(tab: string): void {
    this.activeTab = tab;

    // Reset editing states when changing tabs
    this.editingUser = null;
    this.editingService = null;

    // Don't close sidebar when changing tabs
  }

  // User management
  loadUsers(): void {
    this.loadingUsers = true;
    this.userError = '';

    console.log('Loading users from:', `${environment.apiUrl}/auth/users`);

    this.http.get<{success: boolean, data: User[]}>(`${environment.apiUrl}/auth/users`)
      .pipe(finalize(() => {
        this.loadingUsers = false;
        console.log('Users loading complete, loadingUsers =', this.loadingUsers);
      }))
      .subscribe({
        next: (response) => {
          console.log('Users API response:', response);
          if (response && response.success) {
            this.users = response.data;
            console.log('Users loaded:', this.users);

            // Update the user chart data with the new user counts
            this.updateUserChartData();
          } else {
            this.userError = 'Failed to load users';
            console.log('Loading fallback users due to unsuccessful response');
            this.loadFallbackUsers();
          }
        },
        error: (err) => {
          console.error('Error loading users:', err);
          this.userError = 'Failed to load users. Using sample data instead.';

          // Check for specific error types
          if (err.status === 401) {
            this.userError = 'Authentication error. Please log in again.';
            this.authService.logout();
            this.router.navigate(['/login']);
          } else if (err.status === 403) {
            this.userError = 'You do not have permission to view users.';
          }

          console.log('Loading fallback users due to error');
          this.loadFallbackUsers();
        }
      });
  }

  loadFallbackUsers(): void {
    // Load sample users for demonstration
    this.users = [
      {
        _id: '1',
        name: 'Admin User',
        email: 'admin@example.com',
        role: UserRole.ADMIN,
        createdAt: new Date()
      },
      {
        _id: '2',
        name: 'John Doe',
        email: 'john@example.com',
        role: UserRole.USER,
        createdAt: new Date()
      },
      {
        _id: '3',
        name: 'Jane Smith',
        email: 'jane@example.com',
        role: UserRole.USER,
        createdAt: new Date()
      }
    ];
  }

  editUser(user: User): void {
    this.editingUser = { ...user };
  }

  cancelEditUser(): void {
    this.editingUser = null;
  }

  updateUser(): void {
    if (!this.editingUser) return;

    this.loadingUsers = true;

    // Create a copy of the user without the password field if it's empty
    const userToUpdate = { ...this.editingUser };
    if (!userToUpdate.password) {
      delete userToUpdate.password;
    }

    // Log the request for debugging
    console.log('Updating user:', userToUpdate);
    console.log('Update URL:', `${environment.apiUrl}/auth/users/${this.editingUser._id}`);

    this.http.put<{success: boolean, data: User}>(`${environment.apiUrl}/auth/users/${this.editingUser._id}`, userToUpdate)
      .pipe(finalize(() => this.loadingUsers = false))
      .subscribe({
        next: (response) => {
          console.log('Update user response:', response);
          if (response && response.success) {
            // Update user in the list
            const index = this.users.findIndex(u => u._id === this.editingUser?._id);
            if (index !== -1) {
              this.users[index] = response.data;
            }
            this.editingUser = null;
            this.userError = '';
          } else {
            this.userError = 'Failed to update user';
          }
        },
        error: (err) => {
          console.error('Error updating user:', err);
          this.userError = 'Failed to update user. Please try again.';

          // Check for specific error types
          if (err.status === 401) {
            this.userError = 'Authentication error. Please log in again.';
            this.authService.logout();
            this.router.navigate(['/login']);
          } else if (err.status === 403) {
            this.userError = 'You do not have permission to update users.';
          } else if (err.error && err.error.message) {
            this.userError = `Error: ${err.error.message}`;
          }
        }
      });
  }

  confirmDeleteUser(user: User): void {
    if (!user._id) {
      this.userError = 'Cannot delete user: Missing user ID';
      return;
    }

    this.showConfirmDialog = true;
    this.confirmDialogTitle = 'Delete User';
    this.confirmDialogMessage = `Are you sure you want to delete the user "${user.name}"? This action cannot be undone.`;
    this.confirmDialogAction = () => this.deleteUser(user._id as string);
  }

  deleteUser(userId: string): void {
    this.loadingUsers = true;
    this.showConfirmDialog = false;

    console.log('Deleting user with ID:', userId);
    console.log('Delete URL:', `${environment.apiUrl}/auth/users/${userId}`);

    this.http.delete<{success: boolean}>(`${environment.apiUrl}/auth/users/${userId}`)
      .pipe(finalize(() => this.loadingUsers = false))
      .subscribe({
        next: (response) => {
          console.log('Delete user response:', response);
          if (response && response.success) {
            // Remove user from the list
            this.users = this.users.filter(u => u._id !== userId);
            this.userError = '';

            // Update the user chart data with the new user counts
            this.updateUserChartData();
          } else {
            this.userError = 'Failed to delete user';
          }
        },
        error: (err) => {
          console.error('Error deleting user:', err);
          this.userError = 'Failed to delete user. Please try again.';

          // Check for specific error types
          if (err.status === 401) {
            this.userError = 'Authentication error. Please log in again.';
            this.authService.logout();
            this.router.navigate(['/login']);
          } else if (err.status === 403) {
            this.userError = 'You do not have permission to delete users.';
          } else if (err.error && err.error.message) {
            this.userError = `Error: ${err.error.message}`;
          }
        }
      });
  }

  // Service management
  loadServices(): void {
    this.loadingServices = true;
    this.serviceError = '';

    console.log('Loading services from:', `${environment.apiUrl}/services`);

    // Use direct HTTP call instead of the service to ensure we're getting the raw response
    this.http.get<{success: boolean, data: Service[]}>(`${environment.apiUrl}/services`)
      .pipe(finalize(() => {
        this.loadingServices = false;
        console.log('Services loading complete, loadingServices =', this.loadingServices);
      }))
      .subscribe({
        next: (response) => {
          console.log('Services API response:', response);
          if (response && response.success && response.data && response.data.length > 0) {
            this.services = response.data;
            console.log('Services loaded:', this.services);
          } else {
            this.serviceError = 'No services found';
            console.log('Loading fallback services due to empty response');
            this.loadFallbackServices();
          }
        },
        error: (err) => {
          console.error('Error loading services:', err);
          this.serviceError = 'Failed to load services. Using sample data instead.';

          // Check for specific error types
          if (err.status === 401) {
            this.serviceError = 'Authentication error. Please log in again.';
            this.authService.logout();
            this.router.navigate(['/login']);
          } else if (err.status === 403) {
            this.serviceError = 'You do not have permission to view services.';
          }

          console.log('Loading fallback services due to error');
          this.loadFallbackServices();
        }
      });
  }

  loadFallbackServices(): void {
    console.log('Loading fallback services');
    // Load sample services for demonstration
    this.services = [
      {
        _id: '1',
        title: 'IT Support & Managed Services',
        description: '24/7 technical support, proactive monitoring, and comprehensive IT management',
        icon: 'icon-technical-support',
        features: ['Remote Support', 'Network Monitoring', 'Preventive Maintenance'],
        createdAt: new Date()
      },
      {
        _id: '2',
        title: 'Cybersecurity Solutions',
        description: 'Comprehensive security solutions to protect your business from evolving threats',
        icon: 'icon-idea',
        features: ['Threat Detection', 'Security Audits', 'Employee Training'],
        createdAt: new Date()
      },
      {
        _id: '3',
        title: 'Software Development & Integration',
        description: 'Custom software solutions tailored to your business needs and seamless integration',
        icon: 'icon-strategy',
        features: ['Custom Development', 'API Integration', 'Legacy Modernization'],
        createdAt: new Date()
      }
    ];
    console.log('Fallback services loaded:', this.services);
    this.logState();
  }

  addFeatureField(): void {
    if (this.editingService) {
      this.editingService.features.push('');
    } else {
      this.newService.features.push('');
    }
  }

  removeFeatureField(index: number): void {
    if (this.editingService) {
      if (this.editingService.features.length > 1) {
        this.editingService.features.splice(index, 1);
      }
    } else {
      if (this.newService.features.length > 1) {
        this.newService.features.splice(index, 1);
      }
    }
  }

  createService(): void {
    this.loadingServices = true;

    // Add order field to the new service
    const serviceToCreate = {
      ...this.newService,
      order: this.services.length + 1 // Set order to be after existing services
    };

    console.log('Creating new service:', serviceToCreate);
    console.log('Create URL:', `${environment.apiUrl}/services`);

    this.http.post<{success: boolean, data: Service}>(`${environment.apiUrl}/services`, serviceToCreate)
      .pipe(finalize(() => this.loadingServices = false))
      .subscribe({
        next: (response) => {
          console.log('Create service response:', response);
          if (response && response.success) {
            this.services.push(response.data);
            this.serviceError = '';
            this.showNewServiceForm = false;

            // Reset form
            this.newService = {
              _id: '',
              title: '',
              description: '',
              icon: 'icon-technical-support',
              features: ['']
            };

            // Show success message
            alert('Service created successfully!');
          } else {
            this.serviceError = 'Failed to create service';
          }
        },
        error: (err) => {
          console.error('Error creating service:', err);
          this.serviceError = 'Failed to create service. Please try again.';

          // Check for specific error types
          if (err.status === 401) {
            this.serviceError = 'Authentication error. Please log in again.';
            this.authService.logout();
            this.router.navigate(['/login']);
          } else if (err.status === 403) {
            this.serviceError = 'You do not have permission to create services.';
          } else if (err.error && err.error.message) {
            this.serviceError = `Error: ${err.error.message}`;
          }
        }
      });
  }

  editService(service: Service): void {
    this.editingService = { ...service };
  }

  cancelEditService(): void {
    this.editingService = null;
  }

  updateService(): void {
    if (!this.editingService) return;

    this.loadingServices = true;

    console.log('Updating service:', this.editingService);
    console.log('Update URL:', `${environment.apiUrl}/services/${this.editingService._id}`);

    this.http.put<{success: boolean, data: Service}>(`${environment.apiUrl}/services/${this.editingService._id}`, this.editingService)
      .pipe(finalize(() => this.loadingServices = false))
      .subscribe({
        next: (response) => {
          console.log('Update service response:', response);
          if (response && response.success) {
            // Update service in the list
            const index = this.services.findIndex(s => s._id === this.editingService?._id);
            if (index !== -1) {
              this.services[index] = response.data;
            }
            this.editingService = null;
            this.serviceError = '';

            // Show success message
            alert('Service updated successfully!');
          } else {
            this.serviceError = 'Failed to update service';
          }
        },
        error: (err) => {
          console.error('Error updating service:', err);
          this.serviceError = 'Failed to update service. Please try again.';

          // Check for specific error types
          if (err.status === 401) {
            this.serviceError = 'Authentication error. Please log in again.';
            this.authService.logout();
            this.router.navigate(['/login']);
          } else if (err.status === 403) {
            this.serviceError = 'You do not have permission to update services.';
          } else if (err.error && err.error.message) {
            this.serviceError = `Error: ${err.error.message}`;
          }
        }
      });
  }

  confirmDeleteService(service: Service): void {
    if (!service._id) {
      this.serviceError = 'Cannot delete service: Missing service ID';
      return;
    }

    this.showConfirmDialog = true;
    this.confirmDialogTitle = 'Delete Service';
    this.confirmDialogMessage = `Are you sure you want to delete the service "${service.title}"? This action cannot be undone.`;
    this.confirmDialogAction = () => this.deleteService(service._id as string);
  }

  deleteService(serviceId: string): void {
    this.loadingServices = true;
    this.showConfirmDialog = false;

    console.log('Deleting service with ID:', serviceId);
    console.log('Delete URL:', `${environment.apiUrl}/services/${serviceId}`);

    this.http.delete<{success: boolean}>(`${environment.apiUrl}/services/${serviceId}`)
      .pipe(finalize(() => this.loadingServices = false))
      .subscribe({
        next: (response) => {
          console.log('Delete service response:', response);
          if (response && response.success) {
            // Remove service from the list
            this.services = this.services.filter(s => s._id !== serviceId);
            this.serviceError = '';

            // Show success message
            alert('Service deleted successfully!');
          } else {
            this.serviceError = 'Failed to delete service';
          }
        },
        error: (err) => {
          console.error('Error deleting service:', err);
          this.serviceError = 'Failed to delete service. Please try again.';

          // Check for specific error types
          if (err.status === 401) {
            this.serviceError = 'Authentication error. Please log in again.';
            this.authService.logout();
            this.router.navigate(['/login']);
          } else if (err.status === 403) {
            this.serviceError = 'You do not have permission to delete services.';
          } else if (err.error && err.error.message) {
            this.serviceError = `Error: ${err.error.message}`;
          }
        }
      });
  }

  closeConfirmDialog(): void {
    this.showConfirmDialog = false;
  }

  // Debug method to log component state
  logState(): void {
    if (this.debug) {
      console.log('Dashboard Component State:');
      console.log('- activeTab:', this.activeTab);
      console.log('- users:', this.users);
      console.log('- services:', this.services);
      console.log('- messages:', this.messages);
      console.log('- loadingUsers:', this.loadingUsers);
      console.log('- loadingServices:', this.loadingServices);
      console.log('- loadingMessages:', this.loadingMessages);
      console.log('- userError:', this.userError);
      console.log('- serviceError:', this.serviceError);
      console.log('- messageError:', this.messageError);
      console.log('- editingUser:', this.editingUser);
      console.log('- editingService:', this.editingService);
      console.log('- selectedMessage:', this.selectedMessage);
      console.log('- showNewServiceForm:', this.showNewServiceForm);
    }
  }

  toggleSidebar(): void {
    this.showSidebar = !this.showSidebar;
  }

  // Set light theme
  setLightTheme(): void {
    console.log('Setting light theme');
    this.isDarkTheme = false;

    // Apply to document body
    document.documentElement.classList.remove('dark-theme');
    document.body.classList.remove('dark-theme');

    // Save preference
    localStorage.setItem('dashboard-theme', 'light');

    // Force refresh styles
    setTimeout(() => {
      document.body.style.backgroundColor = '';
      document.body.style.color = '';
      console.log('Light theme applied');
    }, 0);
  }

  // Set dark theme
  setDarkTheme(): void {
    console.log('Setting dark theme');
    this.isDarkTheme = true;

    // Apply to document body
    document.documentElement.classList.add('dark-theme');
    document.body.classList.add('dark-theme');

    // Save preference
    localStorage.setItem('dashboard-theme', 'dark');

    // Force refresh styles
    setTimeout(() => {
      document.body.style.backgroundColor = '#0f172a';
      document.body.style.color = '#f1f5f9';
      console.log('Dark theme applied');
    }, 0);
  }

  // Legacy method for backward compatibility
  toggleTheme(): void {
    console.log('Toggle theme called (legacy method)');
    if (this.isDarkTheme) {
      this.setLightTheme();
    } else {
      this.setDarkTheme();
    }
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

  // Message management
  loadMessages(): void {
    this.loadingMessages = true;
    this.messageError = '';

    console.log('Loading messages from:', `${environment.apiUrl}/messages`);

    this.messageService.getMessages()
      .pipe(finalize(() => {
        this.loadingMessages = false;
        console.log('Messages loading complete, loadingMessages =', this.loadingMessages);
      }))
      .subscribe({
        next: (messages) => {
          console.log('Messages loaded:', messages);
          this.messages = messages;
        },
        error: (err) => {
          console.error('Error loading messages:', err);
          this.messageError = 'Failed to load messages';

          // Check for specific error types
          if (err.status === 401) {
            this.messageError = 'Authentication error. Please log in again.';
            this.authService.logout();
            this.router.navigate(['/login']);
          } else if (err.status === 403) {
            this.messageError = 'You do not have permission to view messages.';
          }

          // Load fallback messages
          this.loadFallbackMessages();
        }
      });
  }

  loadFallbackMessages(): void {
    console.log('Loading fallback messages');

    // Sample messages data
    this.messages = [
      {
        _id: '1',
        name: 'John Doe',
        email: 'john.doe@example.com',
        subject: 'IT Support Inquiry',
        message: 'I need help with setting up my company network. Can you provide a quote for your IT support services?',
        status: 'unread',
        createdAt: new Date()
      },
      {
        _id: '2',
        name: 'Jane Smith',
        email: 'jane.smith@example.com',
        subject: 'Cybersecurity Consultation',
        message: 'We recently experienced a security breach and would like to discuss your cybersecurity solutions. Please contact me at your earliest convenience.',
        status: 'read',
        createdAt: new Date(Date.now() - 86400000) // 1 day ago
      },
      {
        _id: '3',
        name: 'Robert Johnson',
        email: 'robert.johnson@example.com',
        subject: 'Custom Software Development',
        message: 'I\'m interested in developing a custom CRM solution for my business. Can we schedule a meeting to discuss the requirements and pricing?',
        status: 'replied',
        createdAt: new Date(Date.now() - 172800000) // 2 days ago
      }
    ];

    console.log('Fallback messages loaded:', this.messages);
  }

  viewMessage(message: Message): void {
    this.selectedMessage = message;

    // If the message is unread, mark it as read
    if (message.status === 'unread') {
      this.markMessageAsRead(message._id as string);
    }
  }

  markMessageAsRead(messageId: string): void {
    this.messageService.markAsRead(messageId)
      .subscribe({
        next: (updatedMessage) => {
          if (updatedMessage) {
            // Update the message in the list
            const index = this.messages.findIndex(m => m._id === messageId);
            if (index !== -1) {
              this.messages[index] = updatedMessage;
            }

            // Update the selected message if it's the one being viewed
            if (this.selectedMessage && this.selectedMessage._id === messageId) {
              this.selectedMessage = updatedMessage;
            }
          }
        },
        error: (err) => {
          console.error('Error marking message as read:', err);
        }
      });
  }

  markMessageAsReplied(messageId: string): void {
    this.messageService.markAsReplied(messageId)
      .subscribe({
        next: (updatedMessage) => {
          if (updatedMessage) {
            // Update the message in the list
            const index = this.messages.findIndex(m => m._id === messageId);
            if (index !== -1) {
              this.messages[index] = updatedMessage;
            }

            // Update the selected message if it's the one being viewed
            if (this.selectedMessage && this.selectedMessage._id === messageId) {
              this.selectedMessage = updatedMessage;
            }

            // Show success message
            alert('Message marked as replied!');
          }
        },
        error: (err) => {
          console.error('Error marking message as replied:', err);
        }
      });
  }

  deleteMessage(messageId: string): void {
    this.confirmDialogTitle = 'Delete Message';
    this.confirmDialogMessage = 'Are you sure you want to delete this message? This action cannot be undone.';
    this.confirmDialogAction = () => {
      this.loadingMessages = true;
      this.showConfirmDialog = false;

      this.messageService.deleteMessage(messageId)
        .pipe(finalize(() => this.loadingMessages = false))
        .subscribe({
          next: (success) => {
            if (success) {
              // Remove message from the list
              this.messages = this.messages.filter(m => m._id !== messageId);

              // Clear selected message if it's the one being deleted
              if (this.selectedMessage && this.selectedMessage._id === messageId) {
                this.selectedMessage = null;
              }

              // Show success message
              alert('Message deleted successfully!');
            } else {
              this.messageError = 'Failed to delete message';
            }
          },
          error: (err) => {
            console.error('Error deleting message:', err);
            this.messageError = 'Failed to delete message. Please try again.';
          }
        });
    };

    this.showConfirmDialog = true;
  }
}
