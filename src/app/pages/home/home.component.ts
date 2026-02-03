import { Component, inject } from '@angular/core';
import { AsyncPipe, DatePipe, SlicePipe, UpperCasePipe, NgFor } from '@angular/common';
import { DataService } from '../../services/data.service';
import { TruncatePipe } from '../../pipes/truncate.pipe';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [NgFor, AsyncPipe, DatePipe, UpperCasePipe, SlicePipe, TruncatePipe, RouterLink],  template: `
    <section class="container">
      <div class="hero-section">
        <div class="hero-content">
          <div class="hero-text">
            <h1>Welcome to <span class="highlight">Community</span> Help Desk Portal</h1>
            <p class="hero-description">
              Your central hub for service tickets and announcements.
              Stay updated with the latest support requests and community news.
            </p>
            <p class="hero-date">{{ now | date:'fullDate' }}</p>
          </div>          <div class="hero-image">
            <img src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=600&h=600&fit=crop"
                 alt="Modern Workspace"
                 class="support-image">
          </div>
        </div>
      </div>

      <div class="updates-section">
        <h2>Latest Updates</h2>
        <p class="section-subtitle">Recent service tickets and announcements</p>

        <ul class="updates-list">
          <li *ngFor="let post of latest$ | async; let i = index" class="update-item">
            <div class="update-header">
              <span class="update-number">#{{ post.id }}</span>
              <span class="update-date">{{ now | date:'shortTime' }}</span>
            </div>
            <h3 class="update-title">{{ post.title | uppercase }}</h3>
            <p class="update-body">{{ post.body | truncate:120 }}</p>
          </li>
        </ul>

        <div class="action-buttons">
          <a routerLink="/services" class="btn-primary">View All Services →</a>
        </div>
      </div>
    </section>  `,styles: [`
    .container {
      padding: 0;
      margin: 0;
      background: #0a0a0a;
      min-height: 100vh;
    }

    /* Hero Section */
    .hero-section {
      padding: 6rem 4rem;
      background: #0a0a0a;
      position: relative;
      overflow: hidden;
    }

    .hero-content {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 4rem;
      align-items: center;
      max-width: 1400px;
      margin: 0 auto;
      position: relative;
      z-index: 1;
    }

    .hero-text {
      color: white;
    }

    .hero-text h1 {
      font-size: 3.5rem;
      font-weight: 700;
      line-height: 1.2;
      margin: 0 0 2rem 0;
      color: #ffffff;
    }

    .hero-text h1 .highlight {
      color: #27fa00;
      position: relative;
      display: inline-block;
    }

    .hero-description {
      font-size: 1.25rem;
      line-height: 1.8;
      color: #d1d5db;
      margin: 0 0 2rem 0;
      max-width: 90%;
    }

    .hero-date {
      font-size: 1rem;
      color: #27fa00;
      font-weight: 600;
      margin: 0;
      text-transform: uppercase;
      letter-spacing: 1px;
    }

    .hero-image {
      position: relative;
      display: flex;
      justify-content: center;
      align-items: center;
      height: 450px;
    }

    .support-image {
      width: 100%;
      height: 100%;
      object-fit: cover;
      border-radius: 20px;
      box-shadow: 0 20px 60px rgba(39, 250, 0, 0.2);
      border: 2px solid #27fa00;
      transition: all 0.3s ease;
    }

    .support-image:hover {
      transform: scale(1.02);
      box-shadow: 0 25px 70px rgba(39, 250, 0, 0.3);
    }    @media (max-width: 968px) {
      .hero-content {
        grid-template-columns: 1fr;
        gap: 3rem;
      }

      .hero-text h1 {
        font-size: 2.5rem;
      }

      .hero-section {
        padding: 4rem 2rem;
      }

      .hero-image {
        height: 350px;
      }

      .updates-section {
        padding: 4rem 2rem;
      }

      .updates-list {
        grid-template-columns: repeat(2, 1fr);
        gap: 1.25rem;
      }
    }

    @media (max-width: 640px) {
      .updates-list {
        grid-template-columns: 1fr;
      }
    }

    /* Updates Section */
    .updates-section {
      padding: 4rem 4rem;
    }

    .updates-section h2 {
      color: #27fa00;
      margin-bottom: 0.75rem;
      font-size: 2rem;
      font-weight: 700;
    }

    .section-subtitle {
      color: #9ca3af;
      margin-bottom: 2rem;
      font-size: 1rem;
    }    .updates-list {
      list-style: none;
      padding: 0;
      margin: 0;
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 1.5rem;
    }

    .update-item {
      background: linear-gradient(135deg, #1a1a1a 0%, #262626 100%);
      border: 1px solid rgba(39, 250, 0, 0.2);
      border-radius: 16px;
      padding: 1.75rem;
      transition: all 0.3s ease;
      position: relative;
      overflow: hidden;
    }

    .update-item::before {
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

    .update-item:hover {
      transform: translateY(-4px);
      box-shadow: 0 12px 40px rgba(39, 250, 0, 0.15);
      border-color: rgba(39, 250, 0, 0.4);
    }

    .update-item:hover::before {
      opacity: 1;
    }

    .update-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 1rem;
    }

    .update-number {
      background: linear-gradient(135deg, #27fa00 0%, #1bc700 100%);
      color: #0a0a0a;
      padding: 0.35rem 0.85rem;
      border-radius: 8px;
      font-size: 0.85rem;
      font-weight: 700;
      box-shadow: 0 2px 8px rgba(39, 250, 0, 0.3);
    }

    .update-date {
      color: #6b7280;
      font-size: 0.85rem;
      font-weight: 500;
    }

    .update-title {
      color: #ffffff;
      margin: 0 0 1rem 0;
      font-size: 1.15rem;
      font-weight: 600;
      line-height: 1.5;
      letter-spacing: 0.3px;
    }

    .update-body {
      color: #9ca3af;
      margin: 0;
      line-height: 1.7;
      font-size: 0.95rem;
    }

    .action-buttons {
      margin-top: 3rem;
      text-align: center;
    }

    .btn-primary {
      display: inline-block;
      background: linear-gradient(135deg, #27fa00 0%, #1bc700 100%);
      color: #0a0a0a;
      padding: 1rem 2.5rem;
      border-radius: 12px;
      text-decoration: none;
      font-weight: 700;
      font-size: 1rem;
      transition: all 0.3s ease;
      box-shadow: 0 4px 16px rgba(39, 250, 0, 0.3);
      border: 2px solid transparent;
    }

    .btn-primary:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 24px rgba(39, 250, 0, 0.5);
      border-color: #27fa00;
    }
  `]
})
export class HomeComponent {
  private readonly data = inject(DataService);
  readonly now = new Date();

  // Using RxJS map (via getLatest method) to take first 5 posts
  readonly latest$ = this.data.getLatest(5);
}
