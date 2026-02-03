import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgIf, UpperCasePipe, DatePipe, JsonPipe } from '@angular/common';

interface ContactForm {
  name: string;
  email: string;
  subject: string;
  message: string;
  priority: string;
}

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule, NgIf, UpperCasePipe, DatePipe, JsonPipe],
  template: `
    <section class="container">
      <div class="hero-section">
        <h1>Contact <span class="highlight">Support</span></h1>
        <p class="subtitle">We're here to help. Send us a message and we'll respond as soon as possible.</p>
      </div>

      <div class="main-content">
        <div class="form-grid">
          <!-- Contact Form Card -->
          <div class="form-card">
            <div class="form-header">
              <svg class="form-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
              </svg>
              <div>
                <h2>Submit a Support Ticket</h2>
                <p>Fill out the form below and our team will get back to you</p>
              </div>
            </div>

            <form #contactForm="ngForm" (ngSubmit)="onSubmit()" class="contact-form">
              <div class="form-row">
                <div class="form-group">
                  <label for="name">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/>
                      <circle cx="12" cy="7" r="4"/>
                    </svg>
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    [(ngModel)]="formData.name"
                    #nameInput="ngModel"
                    required
                    minlength="2"
                    placeholder="John Doe"
                    class="form-input"
                  />
                  <span class="error-message" *ngIf="nameInput.invalid && nameInput.touched">
                    Name is required (min 2 characters)
                  </span>
                </div>

                <div class="form-group">
                  <label for="email">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                    </svg>
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    [(ngModel)]="formData.email"
                    #emailInput="ngModel"
                    required
                    email
                    placeholder="john.doe@example.com"
                    class="form-input"
                  />
                  <span class="error-message" *ngIf="emailInput.invalid && emailInput.touched">
                    Valid email is required
                  </span>
                </div>
              </div>

              <div class="form-row">
                <div class="form-group">
                  <label for="subject">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/>
                      <polyline points="14 2 14 8 20 8"/>
                    </svg>
                    Subject *
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    [(ngModel)]="formData.subject"
                    #subjectInput="ngModel"
                    required
                    placeholder="Brief description of your issue"
                    class="form-input"
                  />
                  <span class="error-message" *ngIf="subjectInput.invalid && subjectInput.touched">
                    Subject is required
                  </span>
                </div>

                <div class="form-group">
                  <label for="priority">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <circle cx="12" cy="12" r="10"/>
                      <line x1="12" y1="8" x2="12" y2="12"/>
                      <line x1="12" y1="16" x2="12.01" y2="16"/>
                    </svg>
                    Priority Level *
                  </label>
                  <select
                    id="priority"
                    name="priority"
                    [(ngModel)]="formData.priority"
                    required
                    class="form-input"
                  >
                    <option value="">Select priority...</option>
                    <option value="low">Low - General inquiry</option>
                    <option value="medium">Medium - Need assistance</option>
                    <option value="high">High - Urgent issue</option>
                    <option value="critical">Critical - System down</option>
                  </select>
                </div>
              </div>

              <div class="form-group">
                <label for="message">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                  </svg>
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  [(ngModel)]="formData.message"
                  #messageInput="ngModel"
                  required
                  minlength="10"
                  rows="6"
                  placeholder="Describe your issue in detail..."
                  class="form-input"
                ></textarea>
                <span class="error-message" *ngIf="messageInput.invalid && messageInput.touched">
                  Message is required (min 10 characters)
                </span>
              </div>

              <div class="form-actions">
                <button
                  type="submit"
                  [disabled]="contactForm.invalid"
                  class="btn-submit"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <line x1="22" y1="2" x2="11" y2="13"/>
                    <polygon points="22 2 15 22 11 13 2 9 22 2"/>
                  </svg>
                  Submit Ticket
                </button>
                <button
                  type="button"
                  (click)="resetForm(contactForm)"
                  class="btn-reset"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="1 4 1 10 7 10"/>
                    <path d="M3.51 15a9 9 0 102.13-9.36L1 10"/>
                  </svg>
                  Reset Form
                </button>
              </div>
            </form>
          </div>

          <!-- Form Preview -->
          <div class="preview-card">
            <div class="form-header">
              <svg class="form-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                <circle cx="12" cy="12" r="3"/>
              </svg>
              <div>
                <h2>Form Preview</h2>
                <p>See your ticket details before submitting</p>
              </div>
            </div>

            <div class="preview-content">
              <div *ngIf="!hasFormData()" class="empty-preview">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/>
                  <polyline points="14 2 14 8 20 8"/>
                </svg>
                <p>Start filling out the form to see a preview here</p>
              </div>

              <div *ngIf="hasFormData()" class="preview-data">
                <div class="preview-field" *ngIf="formData.name">
                  <label>Full Name</label>
                  <p>{{ formData.name | uppercase }}</p>
                </div>

                <div class="preview-field" *ngIf="formData.email">
                  <label>Email Address</label>
                  <p>{{ formData.email }}</p>
                </div>

                <div class="preview-field" *ngIf="formData.subject">
                  <label>Subject</label>
                  <p>{{ formData.subject | uppercase }}</p>
                </div>

                <div class="preview-field" *ngIf="formData.priority">
                  <label>Priority Level</label>
                  <span class="priority-badge" [class]="'priority-' + formData.priority">
                    {{ formData.priority | uppercase }}
                  </span>
                </div>

                <div class="preview-field" *ngIf="formData.message">
                  <label>Message</label>
                  <p class="message-text">{{ formData.message }}</p>
                </div>
              </div>

              <div *ngIf="submitted" class="success-banner">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M22 11.08V12a10 10 0 11-5.93-9.14"/>
                  <polyline points="22 4 12 14.01 9 11.01"/>
                </svg>
                <div>
                  <h4>Ticket Submitted!</h4>
                  <p>We'll respond shortly</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Quick Contact Info -->
        <div class="contact-info-section">
          <h3>Other Ways to <span class="highlight">Reach Us</span></h3>
          <div class="contact-grid">
            <div class="contact-card">
              <div class="contact-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                </svg>
              </div>
              <div class="contact-info">
                <h4>Email Support</h4>
                <p>support@helpdeskportal.com</p>
                <span class="contact-note">Response within 24 hours</span>
              </div>
            </div>

            <div class="contact-card">
              <div class="contact-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"/>
                </svg>
              </div>
              <div class="contact-info">
                <h4>Phone Support</h4>
                <p>1-800-HELP-DESK</p>
                <span class="contact-note">Available Mon-Fri, 9AM-6PM EST</span>
              </div>
            </div>

            <div class="contact-card">
              <div class="contact-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
              </div>
              <div class="contact-info">
                <h4>Office Location</h4>
                <p>123 Support Street, Tech City</p>
                <span class="contact-note">Visit us during business hours</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .container {
      padding: 0;
      width: 100%;
      min-height: 100vh;
    }

    /* Hero Section */
    .hero-section {
      text-align: center;
      padding: 3rem 2rem 2rem;
      background: #0a0a0a;
      border-bottom: 1px solid rgba(39, 250, 0, 0.2);
    }

    .hero-section h1 {
      color: #ffffff;
      font-size: 2.8rem;
      margin: 0 0 1rem 0;
      font-weight: 700;
      letter-spacing: 0.5px;
    }

    .subtitle {
      color: #888;
      font-size: 1.15rem;
      margin: 0 auto;
      max-width: 700px;
      line-height: 1.6;
    }

    .highlight {
      color: #27fa00;
    }

    /* Main Content */
    .main-content {
      padding: 3rem 3rem;
      background: #0a0a0a;
    }

    /* Form Grid */
    .form-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 2rem;
      margin-bottom: 3rem;
    }

    /* Form & Preview Cards */
    .form-card, .preview-card {
      background: linear-gradient(135deg, #1a1a1a 0%, #262626 100%);
      border: 1px solid rgba(39, 250, 0, 0.2);
      border-radius: 20px;
      overflow: hidden;
      box-shadow: 0 8px 32px rgba(39, 250, 0, 0.1);
    }

    .form-header {
      background: linear-gradient(135deg, rgba(39, 250, 0, 0.1) 0%, rgba(39, 250, 0, 0.05) 100%);
      border-bottom: 1px solid rgba(39, 250, 0, 0.2);
      padding: 2rem;
      display: flex;
      align-items: center;
      gap: 1.5rem;
    }

    .form-icon {
      width: 48px;
      height: 48px;
      color: #27fa00;
      flex-shrink: 0;
    }

    .form-header h2 {
      color: #27fa00;
      font-size: 1.5rem;
      margin: 0 0 0.5rem 0;
      font-weight: 700;
    }

    .form-header p {
      color: #888;
      margin: 0;
      font-size: 0.9rem;
    }

    /* Contact Form */
    .contact-form {
      padding: 2rem;
      display: flex;
      flex-direction: column;
      gap: 1.75rem;
    }

    .form-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1.5rem;
    }

    .form-group {
      display: flex;
      flex-direction: column;
      gap: 0.625rem;
    }

    .form-group label {
      color: #27fa00;
      font-weight: 600;
      font-size: 0.85rem;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    .form-group label svg {
      width: 16px;
      height: 16px;
      color: #27fa00;
    }

    .form-input {
      padding: 0.875rem;
      border: 1px solid rgba(39, 250, 0, 0.3);
      border-radius: 10px;
      background: #0a0a0a;
      color: #ffffff;
      font-size: 0.95rem;
      font-family: inherit;
      transition: all 0.3s;
      outline: none;
    }

    .form-input::placeholder {
      color: #555;
    }

    .form-input:focus {
      border-color: #27fa00;
      box-shadow: 0 0 0 3px rgba(39, 250, 0, 0.1);
      background: #1a1a1a;
    }

    .form-input.ng-invalid.ng-touched {
      border-color: #ff6464;
    }

    .error-message {
      color: #ff6464;
      font-size: 0.8rem;
      font-weight: 500;
      margin-top: 0.25rem;
    }

    textarea.form-input {
      resize: vertical;
      min-height: 120px;
      line-height: 1.6;
    }

    select.form-input {
      cursor: pointer;
      background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%2327fa00' d='M6 9L1 4h10z'/%3E%3C/svg%3E");
      background-repeat: no-repeat;
      background-position: right 0.875rem center;
      background-size: 12px;
      padding-right: 2.5rem;
      appearance: none;
    }

    select.form-input option {
      background: #0a0a0a;
      color: #ffffff;
    }

    /* Form Actions */
    .form-actions {
      display: grid;
      grid-template-columns: 2fr 1fr;
      gap: 1rem;
      margin-top: 0.5rem;
    }

    .btn-submit, .btn-reset {
      padding: 1rem 1.5rem;
      border: none;
      font-size: 0.95rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.75rem;
      border-radius: 10px;
    }

    .btn-submit svg, .btn-reset svg {
      width: 18px;
      height: 18px;
    }

    .btn-submit {
      background: linear-gradient(135deg, #27fa00 0%, #1fc700 100%);
      color: #0a0a0a;
      box-shadow: 0 4px 16px rgba(39, 250, 0, 0.3);
    }

    .btn-submit:hover:not(:disabled) {
      transform: translateY(-2px);
      box-shadow: 0 6px 24px rgba(39, 250, 0, 0.5);
    }

    .btn-submit:disabled {
      background: #333;
      color: #666;
      cursor: not-allowed;
      box-shadow: none;
    }

    .btn-reset {
      background: transparent;
      color: #888;
      border: 1px solid rgba(136, 136, 136, 0.3);
    }

    .btn-reset:hover {
      background: rgba(136, 136, 136, 0.1);
      border-color: #888;
      color: #aaa;
    }

    /* Preview Content */
    .preview-content {
      padding: 2rem;
      min-height: 400px;
    }

    .empty-preview {
      text-align: center;
      padding: 4rem 2rem;
      color: #666;
    }

    .empty-preview svg {
      width: 64px;
      height: 64px;
      color: #27fa00;
      margin: 0 auto 1.5rem;
    }

    .empty-preview p {
      font-size: 0.95rem;
      margin: 0;
      color: #888;
    }

    .preview-data {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }

    .preview-field {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }

    .preview-field label {
      color: #27fa00;
      font-size: 0.75rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .preview-field p {
      color: #ffffff;
      margin: 0;
      padding: 0.875rem;
      background: #0a0a0a;
      border: 1px solid rgba(39, 250, 0, 0.1);
      border-radius: 8px;
      font-size: 0.9rem;
      line-height: 1.6;
    }

    .message-text {
      white-space: pre-wrap;
      line-height: 1.7;
    }

    .priority-badge {
      display: inline-block;
      padding: 0.625rem 1rem;
      border-radius: 8px;
      font-weight: 700;
      font-size: 0.8rem;
      letter-spacing: 0.5px;
      width: fit-content;
      text-transform: uppercase;
    }

    .priority-low {
      background: rgba(39, 250, 0, 0.1);
      color: #27fa00;
      border: 1px solid rgba(39, 250, 0, 0.3);
    }

    .priority-medium {
      background: rgba(255, 193, 7, 0.1);
      color: #ffc107;
      border: 1px solid rgba(255, 193, 7, 0.3);
    }

    .priority-high {
      background: rgba(255, 152, 0, 0.1);
      color: #ff9800;
      border: 1px solid rgba(255, 152, 0, 0.3);
    }

    .priority-critical {
      background: rgba(255, 100, 100, 0.1);
      color: #ff6464;
      border: 1px solid rgba(255, 100, 100, 0.3);
    }

    .success-banner {
      background: linear-gradient(135deg, rgba(39, 250, 0, 0.15) 0%, rgba(39, 250, 0, 0.08) 100%);
      border: 1px solid rgba(39, 250, 0, 0.4);
      border-radius: 12px;
      padding: 1.5rem;
      display: flex;
      align-items: center;
      gap: 1.25rem;
      margin-top: 1rem;
      animation: slideDown 0.4s ease-out;
    }

    @keyframes slideDown {
      from {
        opacity: 0;
        transform: translateY(-10px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .success-banner svg {
      width: 32px;
      height: 32px;
      color: #27fa00;
      flex-shrink: 0;
    }

    .success-banner h4 {
      color: #27fa00;
      margin: 0 0 0.25rem 0;
      font-size: 1rem;
      font-weight: 700;
    }

    .success-banner p {
      color: #888;
      margin: 0;
      font-size: 0.85rem;
    }

    /* Contact Info Section */
    .contact-info-section {
      margin-top: 2rem;
      padding: 3rem;
      background: linear-gradient(135deg, #1a1a1a 0%, #262626 100%);
      border: 1px solid rgba(39, 250, 0, 0.2);
      border-radius: 20px;
    }

    .contact-info-section h3 {
      color: #ffffff;
      text-align: center;
      margin: 0 0 2.5rem 0;
      font-size: 1.75rem;
      font-weight: 700;
    }

    .contact-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 2rem;
    }

    .contact-card {
      background: #0a0a0a;
      border: 1px solid rgba(39, 250, 0, 0.2);
      border-radius: 16px;
      padding: 2rem;
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      gap: 1.25rem;
      transition: all 0.3s;
    }

    .contact-card:hover {
      transform: translateY(-4px);
      box-shadow: 0 8px 24px rgba(39, 250, 0, 0.15);
      border-color: rgba(39, 250, 0, 0.4);
    }

    .contact-icon {
      background: rgba(39, 250, 0, 0.1);
      border: 1px solid rgba(39, 250, 0, 0.3);
      border-radius: 12px;
      width: 64px;
      height: 64px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .contact-icon svg {
      width: 32px;
      height: 32px;
      color: #27fa00;
    }

    .contact-info {
      flex: 1;
    }

    .contact-info h4 {
      color: #27fa00;
      margin: 0 0 0.75rem 0;
      font-size: 1.1rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .contact-info p {
      color: #ffffff;
      margin: 0 0 0.625rem 0;
      font-size: 1rem;
      font-weight: 500;
    }

    .contact-note {
      color: #666;
      font-size: 0.85rem;
      display: block;
    }

    /* Responsive */
    @media (max-width: 1200px) {
      .main-content {
        padding: 2rem;
      }
    }

    @media (max-width: 968px) {
      .hero-section h1 {
        font-size: 2.2rem;
      }

      .form-grid {
        grid-template-columns: 1fr;
      }

      .contact-grid {
        grid-template-columns: 1fr;
      }
    }

    @media (max-width: 768px) {
      .hero-section h1 {
        font-size: 2rem;
      }

      .subtitle {
        font-size: 1rem;
      }

      .main-content {
        padding: 1.5rem 1rem;
      }

      .form-header {
        padding: 1.5rem;
        flex-direction: column;
        text-align: center;
        gap: 1rem;
      }

      .form-icon {
        width: 40px;
        height: 40px;
      }

      .form-header h2 {
        font-size: 1.3rem;
      }

      .contact-form, .preview-content {
        padding: 1.5rem;
      }

      .form-row {
        grid-template-columns: 1fr;
        gap: 1.25rem;
      }

      .form-actions {
        grid-template-columns: 1fr;
      }

      .contact-info-section {
        padding: 2rem 1.5rem;
      }

      .success-banner {
        flex-direction: column;
        text-align: center;
      }
    }
  `]
})
export class ContactComponent {
  pageTitle = 'Contact Support';
  submitted = false;
  submittedDate = new Date();

  formData: ContactForm = {
    name: '',
    email: '',
    subject: '',
    message: '',
    priority: ''
  };

  onSubmit(): void {
    this.submitted = true;
    this.submittedDate = new Date();
    console.log('Form submitted:', this.formData);

    // Reset submitted flag after 5 seconds
    setTimeout(() => {
      this.submitted = false;
    }, 5000);
  }

  resetForm(form: any): void {
    form.resetForm();
    this.submitted = false;
    this.formData = {
      name: '',
      email: '',
      subject: '',
      message: '',
      priority: ''
    };
  }

  hasFormData(): boolean {
    return !!this.formData.name || !!this.formData.email || !!this.formData.subject || !!this.formData.message || !!this.formData.priority;
  }
}
