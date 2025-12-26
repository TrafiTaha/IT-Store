import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgChartsModule } from 'ng2-charts';
import { QRCodeModule } from 'angularx-qrcode';  // Added QRCodeModule import
// QR code functionality implemented with a placeholder
// Import cart components
import { CartComponent } from './components/cart/cart.component';
import { CartIconComponent } from './components/cart-icon/cart-icon.component';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HeaderComponent } from './components/header/header.component';
import { BannerComponent } from './components/banner/banner.component';
import { AboutComponent } from './components/about/about.component';
import { ServicesComponent } from './components/services/services.component';
import { TestimonialComponent } from './components/testimonial/testimonial.component';
import { PortfolioComponent } from './components/portfolio/portfolio.component';
import { ContactComponent } from './components/contact/contact.component';
import { FooterComponent } from './components/footer/footer.component';
import { HomeComponent } from './components/home/home.component';
import { LoginComponent } from './components/auth/login/login.component';
import { RegisterComponent } from './components/auth/register/register.component';
import { ForgotPasswordComponent } from './components/auth/forgot-password/forgot-password.component';
import { ResetPasswordComponent } from './components/auth/reset-password/reset-password.component';
import { AdminDashboardComponent } from './components/auth/admin-dashboard/admin-dashboard.component';
import { AuthCallbackComponent } from './components/auth/auth-callback/auth-callback.component';
import { BannerEditorComponent } from './components/admin/banner-editor/banner-editor.component';
import { AboutEditorComponent } from './components/admin/about-editor/about-editor.component';
import { ServiceEditorComponent } from './components/admin/service-editor/service-editor.component';
import { TestimonialEditorComponent } from './components/admin/testimonial-editor/testimonial-editor.component';
import { PortfolioEditorComponent } from './components/admin/portfolio-editor/portfolio-editor.component';
import { ContactEditorComponent } from './components/admin/contact-editor/contact-editor.component';
import { FooterEditorComponent } from './components/admin/footer-editor/footer-editor.component';

// Services
import { HttpInterceptorService } from './services/http-interceptor.service';
import { SignupComponent } from './components/auth/signup/signup.component';
import { DashboardComponent } from './components/admin/dashboard/dashboard.component';
import { ProductManagementComponent } from './components/admin/product-management/product-management.component';
import { AdminLayoutComponent } from './components/admin/admin-layout/admin-layout.component';
import { ProductDetailsComponent } from './components/product-details/product-details.component';
import { SettingsComponent } from './components/admin/settings/settings.component';

@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    BannerComponent,
    AboutComponent,
    ServicesComponent,
    TestimonialComponent,
    PortfolioComponent,
    ContactComponent,
    FooterComponent,
    HomeComponent,
    LoginComponent,
    RegisterComponent,
    ForgotPasswordComponent,
    ResetPasswordComponent,
    AdminDashboardComponent,
    AuthCallbackComponent,
    BannerEditorComponent,
    AboutEditorComponent,
    ServiceEditorComponent,
    TestimonialEditorComponent,
    PortfolioEditorComponent,
    ContactEditorComponent,
    FooterEditorComponent,
    SignupComponent,
    DashboardComponent,
    ProductManagementComponent,
    AdminLayoutComponent,
    CartComponent,
    CartIconComponent,
    ProductDetailsComponent,
    SettingsComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    FormsModule,
    ReactiveFormsModule,
    NgChartsModule,
    QRCodeModule  // Added QRCodeModule to imports
  ],
  providers: [
    { provide: HTTP_INTERCEPTORS, useClass: HttpInterceptorService, multi: true }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
