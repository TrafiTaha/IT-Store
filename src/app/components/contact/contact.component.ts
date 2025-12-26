import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MessageService, Message } from '../../services/message.service';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent implements OnInit {
  contactForm: FormGroup;
  submitted = false;
  success = false;
  error = '';
  loading = false;

  constructor(
    private formBuilder: FormBuilder,
    private messageService: MessageService
  ) {
    this.contactForm = this.formBuilder.group({
      name: ['', [Validators.required, Validators.maxLength(100)]],
      email: ['', [Validators.required, Validators.email]],
      phone: [''],
      subject: ['', [Validators.required, Validators.maxLength(200)]],
      message: ['', [Validators.required]]
    });
  }

  ngOnInit(): void {
  }

  // Getter for easy access to form fields
  get f() { return this.contactForm.controls; }

  onSubmit() {
    this.submitted = true;
    this.success = false;
    this.error = '';

    // Stop here if form is invalid
    if (this.contactForm.invalid) {
      return;
    }

    this.loading = true;

    const messageData: Message = {
      name: this.f['name'].value,
      email: this.f['email'].value,
      phone: this.f['phone'].value,
      subject: this.f['subject'].value,
      message: this.f['message'].value
    };

    console.log('Sending message:', messageData);

    this.messageService.createMessage(messageData)
      .subscribe({
        next: (response) => {
          this.loading = false;
          if (response) {
            this.success = true;
            this.contactForm.reset();
            this.submitted = false;

            // Show success message
            alert('Your message has been sent successfully! We will get back to you soon.');
          } else {
            this.error = 'Failed to send message. Please try again.';
          }
        },
        error: (err) => {
          this.loading = false;
          console.error('Error sending message:', err);
          this.error = 'An error occurred while sending your message. Please try again.';

          if (err.error && err.error.error) {
            if (Array.isArray(err.error.error)) {
              this.error = err.error.error.join(', ');
            } else {
              this.error = err.error.error;
            }
          }
        }
      });
  }
}
