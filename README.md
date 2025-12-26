# TechGuru IT Solutions Website

A modern, responsive IT solutions website built with Angular and Node.js.

## Features

- Responsive design
- Dynamic content management
- Admin dashboard
- Contact form
- Portfolio showcase
- Testimonials
- Services section
- About section
- Authentication and authorization

## Technologies Used

### Frontend
- Angular 14+
- TypeScript
- HTML/CSS
- Bootstrap
- RxJS

### Backend
- Node.js
- Express
- MongoDB
- Mongoose
- JWT Authentication
- Multer (file uploads)

## Getting Started

### Prerequisites
- Node.js (v14+)
- MongoDB
- Angular CLI

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd techguru-website
```

2. Install frontend dependencies
```bash
npm install
```

3. Install backend dependencies
```bash
cd backend
npm install
```

4. Set up environment variables
Create a `.env` file in the backend directory with the following variables:
```
MONGODB_URI=mongodb://localhost:27017/techguru
PORT=5000
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRE=30d
```

### Running the Application

1. Start the backend server
```bash
cd backend
npm run dev
```

2. Start the frontend application
```bash
cd ..
ng serve
```

3. Access the application
- Frontend: http://localhost:4200
- Backend API: http://localhost:5000/api

## API Endpoints

### Authentication
- POST /api/auth/register - Register a new user
- POST /api/auth/login - Login user
- GET /api/auth/me - Get current user
- POST /api/auth/forgot-password - Request password reset
- PUT /api/auth/reset-password/:resettoken - Reset password
- PUT /api/auth/update-details - Update user details
- PUT /api/auth/update-password - Update password

### Banner
- GET /api/banner - Get banner
- POST /api/banner - Create banner (Admin)
- PUT /api/banner - Update banner (Admin)

### About
- GET /api/about - Get about
- POST /api/about - Create about (Admin)
- PUT /api/about - Update about (Admin)

### Services
- GET /api/services - Get all services
- GET /api/services/:id - Get single service
- POST /api/services - Create service (Admin)
- PUT /api/services/:id - Update service (Admin)
- DELETE /api/services/:id - Delete service (Admin)

### Testimonials
- GET /api/testimonials - Get all testimonials
- GET /api/testimonials/:id - Get single testimonial
- POST /api/testimonials - Create testimonial (Admin)
- PUT /api/testimonials/:id - Update testimonial (Admin)
- DELETE /api/testimonials/:id - Delete testimonial (Admin)

### Portfolio
- GET /api/portfolio - Get all portfolio items
- GET /api/portfolio/category/:category - Get portfolio items by category
- GET /api/portfolio/:id - Get single portfolio item
- POST /api/portfolio - Create portfolio item (Admin)
- PUT /api/portfolio/:id - Update portfolio item (Admin)
- DELETE /api/portfolio/:id - Delete portfolio item (Admin)

### Contact
- POST /api/contact - Submit contact form
- GET /api/contact - Get all contact submissions (Admin)
- GET /api/contact/status/:status - Get contact submissions by status (Admin)
- GET /api/contact/:id - Get single contact submission (Admin)
- PUT /api/contact/:id - Update contact status (Admin)
- DELETE /api/contact/:id - Delete contact submission (Admin)

### Footer
- GET /api/footer - Get footer
- POST /api/footer - Create footer (Admin)
- PUT /api/footer - Update footer (Admin)

### File Upload
- POST /api/upload - Upload single file (Admin)
- POST /api/upload/multiple - Upload multiple files (Admin)
- DELETE /api/upload/:filename - Delete file (Admin)

## Angular CLI Commands

This project was generated with [Angular CLI](https://github.com/angular/angular-cli) version 14.2.13.

### Development server

Run `ng serve` for a dev server. Navigate to `http://localhost:4200/`. The application will automatically reload if you change any of the source files.

### Build

Run `ng build` to build the project. The build artifacts will be stored in the `dist/` directory.

## License

This project is licensed under the MIT License.
