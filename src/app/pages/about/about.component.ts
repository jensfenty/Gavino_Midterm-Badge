import { Component, OnInit, OnDestroy } from '@angular/core';
import { DatePipe, UpperCasePipe } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [DatePipe, UpperCasePipe],template: `
    <section class="container">
      <div class="hero-section">
        <div class="hero-content">
          <h1>About <span class="highlight">Community</span> Help Desk Portal</h1>
          <p class="subtitle">Your centralized platform for managing service requests and community support</p>
          <div class="datetime-display">
            <span class="date-badge">{{ now | date:'fullDate' }}</span>
            <span class="time-badge">{{ now | date:'mediumTime' }}</span>
          </div>
        </div>
      </div>

      <div class="content-section">
        <div class="mission-section">
          <h2>{{ missionTitle | uppercase }}</h2>
          <p class="mission-text">
            We provide a seamless experience for community members to submit, track,
            and resolve service tickets efficiently. Our platform ensures transparency,
            accessibility, and quick response times for all your support needs.
          </p>
        </div>

        <div class="features-grid">
          <div class="feature-card">
            <div class="icon-wrapper">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M12 2L2 7l10 5 10-5-10-5z"/>
                <path d="M2 17l10 5 10-5"/>
                <path d="M2 12l10 5 10-5"/>
              </svg>
            </div>
            <h3>Our Mission</h3>
            <p>
              To provide a seamless experience for community members to submit, track,
              and resolve service tickets efficiently.
            </p>
          </div>

          <div class="feature-card">
            <div class="icon-wrapper">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="2" y="7" width="20" height="14" rx="2"/>
                <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
              </svg>
            </div>
            <h3>What We Offer</h3>
            <p>
              Real-time ticket updates, comprehensive service catalog,
              and easy-to-use search and filtering capabilities.
            </p>
          </div>

          <div class="feature-card">
            <div class="icon-wrapper">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                <circle cx="9" cy="7" r="4"/>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
              </svg>
            </div>
            <h3>Community First</h3>
            <p>
              Built with the community in mind, ensuring transparency,
              accessibility, and quick response times.
            </p>
          </div>
        </div>        <div class="info-box">
          <h3>{{ systemInfoTitle | uppercase }}</h3>
          <div class="info-grid">
            <div class="info-item">
              <div class="info-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <circle cx="12" cy="12" r="10"/>
                  <path d="M12 6v6l4 2"/>
                </svg>
              </div>
              <div class="info-content">
                <span class="label">Version</span>
                <span class="value">1.0.0</span>
              </div>
            </div>
            <div class="info-item">
              <div class="info-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                  <line x1="16" y1="2" x2="16" y2="6"/>
                  <line x1="8" y1="2" x2="8" y2="6"/>
                  <line x1="3" y1="10" x2="21" y2="10"/>
                </svg>
              </div>
              <div class="info-content">
                <span class="label">Last Updated</span>
                <span class="value">{{ now | date:'medium' }}</span>
              </div>
            </div>
            <div class="info-item">
              <div class="info-icon status-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                  <polyline points="22 4 12 14.01 9 11.01"/>
                </svg>
              </div>
              <div class="info-content">
                <span class="label">Status</span>
                <span class="value status-active">
                  <span class="status-dot"></span>
                  Active & Operational
                </span>
              </div>
            </div>
            <div class="info-item">
              <div class="info-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
                  <polyline points="7.5 4.21 12 6.81 16.5 4.21"/>
                  <polyline points="7.5 19.79 7.5 14.6 3 12"/>
                  <polyline points="21 12 16.5 14.6 16.5 19.79"/>
                  <polyline points="3.27 6.96 12 12.01 20.73 6.96"/>
                  <line x1="12" y1="22.08" x2="12" y2="12"/>
                </svg>
              </div>
              <div class="info-content">
                <span class="label">Data Source</span>
                <span class="value">JSONPlaceholder API</span>
              </div>
            </div>
          </div>
        </div>

        <div class="cta-section">
          <h3>Need Help?</h3>
          <p>
            Visit our <a href="/contact" class="link">Contact Page</a> or
            browse our <a href="/services" class="link">Services</a> to find what you need.
          </p>
        </div>
      </div>
    </section>
  `,  styles: [`
    .container {
      padding: 0;
      margin: 0;
      background: #0a0a0a;
      min-height: 100vh;
    }    /* Hero Section */
    .hero-section {
      padding: 4rem 4rem 2rem 4rem;
      background: #0a0a0a;
      text-align: center;
    }

    .hero-content h1 {
      font-size: 3.5rem;
      font-weight: 700;
      line-height: 1.2;
      margin: 0 0 1.5rem 0;
      color: #ffffff;
    }

    .hero-content h1 .highlight {
      color: #27fa00;
    }

    .subtitle {
      font-size: 1.3rem;
      color: #d1d5db;
      margin: 0 0 2rem 0;
      max-width: 700px;
      margin-left: auto;
      margin-right: auto;
    }

    .datetime-display {
      display: flex;
      justify-content: center;
      gap: 1.5rem;
      flex-wrap: wrap;
    }

    .date-badge, .time-badge {
      background: rgba(39, 250, 0, 0.1);
      border: 1px solid #27fa00;
      color: #27fa00;
      padding: 0.6rem 1.5rem;
      border-radius: 8px;
      font-size: 0.95rem;
      font-weight: 600;
    }    /* Content Section */
    .content-section {
      padding: 2rem 4rem 4rem 4rem;
      max-width: 1400px;
      margin: 0 auto;
    }

    .mission-section {
      margin-bottom: 3rem;
      text-align: center;
    }

    .mission-section h2 {
      color: #27fa00;
      font-size: 2rem;
      font-weight: 700;
      margin-bottom: 1.5rem;
      letter-spacing: 1px;
    }

    .mission-text {
      font-size: 1.2rem;
      line-height: 1.8;
      color: #d1d5db;
      max-width: 900px;
      margin: 0 auto;
    }

    /* Features Grid */
    .features-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 2rem;
      margin-bottom: 4rem;
    }

    .feature-card {
      background: linear-gradient(135deg, #1a1a1a 0%, #262626 100%);
      border: 1px solid rgba(39, 250, 0, 0.2);
      border-radius: 16px;
      padding: 2rem;
      transition: all 0.3s ease;
      position: relative;
      overflow: hidden;
    }

    .feature-card::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      width: 4px;
      height: 100%;
      background: linear-gradient(180deg, #27fa00, #1bc700);
      opacity: 0;
      transition: opacity 0.3s ease;
    }

    .feature-card:hover {
      transform: translateY(-8px);
      box-shadow: 0 12px 40px rgba(39, 250, 0, 0.2);
      border-color: rgba(39, 250, 0, 0.4);
    }

    .feature-card:hover::before {
      opacity: 1;
    }

    .icon-wrapper {
      width: 60px;
      height: 60px;
      background: rgba(39, 250, 0, 0.1);
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-bottom: 1.5rem;
    }

    .icon-wrapper svg {
      width: 32px;
      height: 32px;
      color: #27fa00;
    }

    .feature-card h3 {
      color: #ffffff;
      margin: 0 0 1rem 0;
      font-size: 1.3rem;
      font-weight: 600;
    }

    .feature-card p {
      color: #9ca3af;
      margin: 0;
      line-height: 1.7;
      font-size: 1rem;
    }    /* Info Box */
    .info-box {
      background: linear-gradient(135deg, #1a1a1a 0%, #262626 100%);
      border: 1px solid rgba(39, 250, 0, 0.3);
      border-radius: 20px;
      padding: 3rem;
      margin-bottom: 3rem;
      box-shadow: 0 8px 32px rgba(39, 250, 0, 0.1);
    }

    .info-box h3 {
      color: #27fa00;
      margin: 0 0 2.5rem 0;
      font-size: 1.5rem;
      font-weight: 700;
      letter-spacing: 1.5px;
      text-align: center;
    }

    .info-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 2rem;
    }

    .info-item {
      display: flex;
      align-items: center;
      gap: 1.25rem;
      padding: 1.5rem;
      background: rgba(39, 250, 0, 0.05);
      border-radius: 12px;
      border: 1px solid rgba(39, 250, 0, 0.1);
      transition: all 0.3s ease;
    }

    .info-item:hover {
      background: rgba(39, 250, 0, 0.08);
      border-color: rgba(39, 250, 0, 0.3);
      transform: translateY(-2px);
    }

    .info-icon {
      width: 48px;
      height: 48px;
      background: rgba(39, 250, 0, 0.1);
      border-radius: 10px;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    .info-icon svg {
      width: 24px;
      height: 24px;
      color: #27fa00;
    }

    .info-icon.status-icon {
      background: rgba(39, 250, 0, 0.15);
    }

    .info-content {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
      flex: 1;
    }

    .info-item .label {
      color: #9ca3af;
      font-size: 0.85rem;
      text-transform: uppercase;
      letter-spacing: 0.8px;
      font-weight: 600;
    }

    .info-item .value {
      color: #ffffff;
      font-size: 1.1rem;
      font-weight: 600;
      line-height: 1.4;
    }

    .status-active {
      color: #27fa00;
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    .status-dot {
      width: 8px;
      height: 8px;
      background: #27fa00;
      border-radius: 50%;
      animation: pulse-dot 2s ease-in-out infinite;
    }

    @keyframes pulse-dot {
      0%, 100% {
        opacity: 1;
        box-shadow: 0 0 0 0 rgba(39, 250, 0, 0.7);
      }
      50% {
        opacity: 0.8;
        box-shadow: 0 0 0 6px rgba(39, 250, 0, 0);
      }
    }

    /* CTA Section */
    .cta-section {
      text-align: center;
      padding: 3rem;
      background: linear-gradient(135deg, #1a1a1a 0%, #262626 100%);
      border-radius: 16px;
      border: 1px solid rgba(39, 250, 0, 0.2);
    }

    .cta-section h3 {
      color: #ffffff;
      margin: 0 0 1rem 0;
      font-size: 1.8rem;
      font-weight: 600;
    }

    .cta-section p {
      color: #d1d5db;
      margin: 0;
      font-size: 1.1rem;
    }

    .link {
      color: #27fa00;
      text-decoration: none;
      font-weight: 600;
      transition: all 0.3s;
      border-bottom: 2px solid transparent;
    }

    .link:hover {
      border-bottom: 2px solid #27fa00;
    }

    /* Responsive */
    @media (max-width: 968px) {
      .hero-section {
        padding: 4rem 2rem;
      }

      .hero-content h1 {
        font-size: 2.5rem;
      }

      .content-section {
        padding: 3rem 2rem;
      }

      .features-grid {
        grid-template-columns: 1fr;
        gap: 1.5rem;
      }

      .info-grid {
        grid-template-columns: 1fr;
        gap: 1.5rem;
      }
    }
  `]
})
export class AboutComponent implements OnInit, OnDestroy {
  now = new Date();
  private intervalId: any;
  
  readonly pageTitle = 'About Community Help Desk Portal';
  readonly missionTitle = 'Our Mission & Vision';
  readonly systemInfoTitle = 'System Information';

  ngOnInit() {
    // Update time every second with Philippine Manila Time
    this.intervalId = setInterval(() => {
      this.now = new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Manila' }));
    }, 1000);
  }

  ngOnDestroy() {
    // Clear interval when component is destroyed
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }
}
