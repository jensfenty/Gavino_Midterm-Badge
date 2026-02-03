import { Component, inject } from '@angular/core';
import { AsyncPipe, NgFor, NgIf, UpperCasePipe, SlicePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DataService, Post } from '../../services/data.service';
import { TruncatePipe } from '../../pipes/truncate.pipe';
import { BehaviorSubject, combineLatest, Observable, of } from 'rxjs';
import { map, catchError, startWith, debounceTime, distinctUntilChanged } from 'rxjs/operators';

interface ServiceState {
  posts: Post[];
  loading: boolean;
  error: string | null;
}

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [FormsModule, NgFor, NgIf, AsyncPipe, UpperCasePipe, SlicePipe, TruncatePipe],  template: `
    <section class="container">
      <div class="hero-section">
        <h1>Service Tickets & <span class="highlight">Announcements</span></h1>
        <p class="subtitle">Browse all service tickets and community updates</p>
      </div>

      <div class="search-section">
        <div class="search-box">
          <svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="11" cy="11" r="8"/>
            <path d="m21 21-4.35-4.35"/>
          </svg>
          <input
            type="text"
            [(ngModel)]="query"
            (ngModelChange)="onSearchChange($event)"
            placeholder="Search by title or description..."
            class="search-input"
          />
          <button *ngIf="query" (click)="clearSearch()" class="clear-btn">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>
      </div>

      <!-- Loading State -->
      <div *ngIf="(state$ | async)?.loading" class="loading-state">
        <div class="spinner"></div>
        <p>Loading service tickets...</p>
      </div>

      <!-- Error State -->
      <div *ngIf="(state$ | async)?.error as error" class="error-state">
        <svg class="error-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="12" cy="12" r="10"/>
          <line x1="12" y1="8" x2="12" y2="12"/>
          <line x1="12" y1="16" x2="12.01" y2="16"/>
        </svg>
        <h3>Oops! Something went wrong</h3>
        <p>{{ error }}</p>
        <button (click)="retry()" class="retry-btn">Try Again</button>
      </div>

      <!-- Data State -->
      <div *ngIf="!(state$ | async)?.loading && !(state$ | async)?.error" class="content-section">
        <div class="results-info">
          <p class="result-count">
            <span class="count-number">{{ (state$ | async)?.posts?.length || 0 }}</span>
            {{ (state$ | async)?.posts?.length === 1 ? 'result' : 'results' }} found
            <span *ngIf="query" class="search-query">for "{{ query }}"</span>
          </p>
          <button *ngIf="query" (click)="clearSearch()" class="clear-all-btn">Clear Search</button>
        </div>

        <!-- No Results -->
        <div *ngIf="(state$ | async)?.posts?.length === 0" class="no-results">
          <svg class="no-results-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
          </svg>
          <h3>No tickets found</h3>
          <p>Try adjusting your search terms</p>
        </div>

        <!-- Service List -->
        <ul class="services-list">
          <li *ngFor="let post of (state$ | async)?.posts; let i = index; trackBy: trackByPostId"
              class="service-item">
            <div class="service-header">
              <div class="service-meta">
                <span class="service-id">#{{ post.id }}</span>
                <span class="service-user">User {{ post.userId }}</span>
              </div>
              <span class="service-badge">Open</span>
            </div>

            <h3 class="service-title">{{ post.title | uppercase }}</h3>

            <p class="service-body">{{ post.body | truncate:150 }}</p>            <div class="service-footer">
              <button (click)="viewTicketDetails(post)" class="view-details-btn">
                View Details
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <line x1="5" y1="12" x2="19" y2="12"/>
                  <polyline points="12 5 19 12 12 19"/>
                </svg>
              </button>
            </div>
          </li>        </ul>
      </div>
    </section>

    <!-- Ticket Details Modal -->
    <div *ngIf="selectedTicket" class="modal-overlay" (click)="closeModal()">
      <div class="modal-content" (click)="$event.stopPropagation()">
        <div class="modal-header">
          <div class="modal-title-section">
            <h2>Ticket Details</h2>
            <span class="modal-ticket-id">#{{ selectedTicket.id }}</span>
          </div>
          <button (click)="closeModal()" class="modal-close-btn">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        <div class="modal-body">
          <div class="modal-field">
            <label>Title</label>
            <p class="modal-value">{{ selectedTicket.title | uppercase }}</p>
          </div>

          <div class="modal-field">
            <label>User ID</label>
            <p class="modal-value">{{ selectedTicket.userId }}</p>
          </div>

          <div class="modal-field">
            <label>Ticket ID</label>
            <p class="modal-value">{{ selectedTicket.id }}</p>
          </div>

          <div class="modal-field">
            <label>Status</label>
            <span class="modal-status-badge">Open</span>
          </div>

          <div class="modal-field">
            <label>Description</label>
            <p class="modal-value modal-description">{{ selectedTicket.body }}</p>
          </div>
        </div>

        <div class="modal-footer">
          <button (click)="closeModal()" class="modal-btn-close">
            Close
          </button>
        </div>
      </div>
    </div>
  `,styles: [`
    .container {
      padding: 0;
      width: 100%;
    }

    /* Hero Section */
    .hero-section {
      text-align: center;
      padding: 3rem 2rem;
      background: #0a0a0a;
      border-bottom: 1px solid rgba(39, 250, 0, 0.2);
    }

    .hero-section h1 {
      color: #ffffff;
      font-size: 2.5rem;
      margin: 0 0 1rem 0;
      font-weight: 700;
      letter-spacing: 0.5px;
    }

    .highlight {
      color: #27fa00;
    }

    .subtitle {
      color: #888;
      font-size: 1.1rem;
      margin: 0;
    }

    /* Search Section */
    .search-section {
      padding: 2rem;
      background: #0a0a0a;
    }

    .search-box {
      position: relative;
      max-width: 700px;
      margin: 0 auto;
    }

    .search-icon {
      position: absolute;
      left: 1.25rem;
      top: 50%;
      transform: translateY(-50%);
      width: 20px;
      height: 20px;
      color: #27fa00;
    }    .search-input {
      width: 100%;
      padding: 1rem 3.5rem;
      font-size: 1rem;
      border: 1px solid rgba(39, 250, 0, 0.3);
      border-radius: 12px;
      background: #1a1a1a;
      color: #ffffff;
      outline: none;
      transition: all 0.3s;
      font-family: inherit;
    }

    .search-input::placeholder {
      color: #666;
    }

    .search-input:focus {
      border-color: #27fa00;
      box-shadow: 0 0 0 3px rgba(39, 250, 0, 0.1);
    }    .clear-btn {
      position: absolute;
      right: 1rem;
      top: 50%;
      transform: translateY(-50%);
      background: rgba(39, 250, 0, 0.1);
      color: #27fa00;
      border: 1px solid rgba(39, 250, 0, 0.3);
      border-radius: 8px;
      width: 32px;
      height: 32px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.3s;
      padding: 0;
    }

    .clear-btn svg {
      width: 16px;
      height: 16px;
    }

    .clear-btn:hover {
      background: rgba(39, 250, 0, 0.2);
      border-color: #27fa00;
    }

    /* Loading State */
    .loading-state {
      text-align: center;
      padding: 5rem 2rem;
      background: #0a0a0a;
    }

    .spinner {
      width: 60px;
      height: 60px;
      border: 4px solid rgba(39, 250, 0, 0.1);
      border-top: 4px solid #27fa00;
      border-radius: 50%;
      margin: 0 auto 1.5rem;
      animation: spin 1s linear infinite;
    }

    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }

    .loading-state p {
      color: #888;
      font-size: 1.1rem;
    }    /* Error State */
    .error-state {
      text-align: center;
      padding: 4rem 2rem;
      background: linear-gradient(135deg, #1a1a1a 0%, #262626 100%);
      border: 1px solid rgba(255, 100, 100, 0.3);
      border-radius: 16px;
      margin: 2rem;
    }

    .error-icon {
      width: 64px;
      height: 64px;
      color: #ff6464;
      margin: 0 auto 1.5rem;
    }

    .error-state h3 {
      color: #ff6464;
      margin: 0 0 1rem 0;
      font-size: 1.5rem;
      font-weight: 600;
    }

    .error-state p {
      color: #888;
      margin: 0 0 2rem 0;
      line-height: 1.6;
    }    .retry-btn {
      background: linear-gradient(135deg, #27fa00 0%, #1fc700 100%);
      color: #0a0a0a;
      border: none;
      border-radius: 10px;
      padding: 0.875rem 2rem;
      font-size: 1rem;
      cursor: pointer;
      font-weight: 600;
      transition: all 0.3s;
    }

    .retry-btn:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(39, 250, 0, 0.3);
    }

    /* Content Section */
    .content-section {
      padding: 2rem;
      background: #0a0a0a;
    }    /* Results Info */
    .results-info {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 2rem;
      padding: 1rem;
      background: linear-gradient(135deg, #1a1a1a 0%, #262626 100%);
      border: 1px solid rgba(39, 250, 0, 0.2);
      border-radius: 12px;
    }

    .result-count {
      color: #888;
      margin: 0;
      font-size: 1rem;
    }

    .count-number {
      color: #27fa00;
      font-weight: 700;
      font-size: 1.3rem;
      margin-right: 0.25rem;
    }

    .search-query {
      color: #27fa00;
      font-weight: 600;
    }    .clear-all-btn {
      background: transparent;
      color: #27fa00;
      border: 1px solid #27fa00;
      border-radius: 8px;
      padding: 0.5rem 1.25rem;
      cursor: pointer;
      font-size: 0.9rem;
      font-weight: 500;
      transition: all 0.3s;
    }

    .clear-all-btn:hover {
      background: rgba(39, 250, 0, 0.1);
      box-shadow: 0 0 12px rgba(39, 250, 0, 0.2);
    }    /* No Results */
    .no-results {
      text-align: center;
      padding: 5rem 2rem;
      background: linear-gradient(135deg, #1a1a1a 0%, #262626 100%);
      border: 1px solid rgba(39, 250, 0, 0.2);
      border-radius: 16px;
    }

    .no-results-icon {
      width: 64px;
      height: 64px;
      color: #27fa00;
      margin: 0 auto 1.5rem;
    }

    .no-results h3 {
      color: #ffffff;
      margin: 0 0 0.75rem 0;
      font-size: 1.5rem;
      font-weight: 600;
    }

    .no-results p {
      color: #888;
      margin: 0;
    }

    /* Services List */
    .services-list {
      list-style: none;
      padding: 0;
      margin: 0;
      display: grid;
      gap: 1.5rem;
      grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
    }    .service-item {
      background: linear-gradient(135deg, #1a1a1a 0%, #262626 100%);
      border: 1px solid rgba(39, 250, 0, 0.2);
      border-radius: 16px;
      padding: 1.75rem;
      transition: all 0.3s;
      position: relative;
      overflow: hidden;
    }

    .service-item::before {
      content: '';
      position: absolute;
      left: 0;
      top: 0;
      height: 100%;
      width: 4px;
      background: #27fa00;
      transform: scaleY(0);
      transition: transform 0.3s;
    }

    .service-item:hover {
      transform: translateY(-4px);
      box-shadow: 0 8px 24px rgba(39, 250, 0, 0.15);
      border-color: #27fa00;
    }

    .service-item:hover::before {
      transform: scaleY(1);
    }

    .service-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 1.25rem;
    }

    .service-meta {
      display: flex;
      gap: 0.75rem;
      align-items: center;
    }    .service-id {
      background: linear-gradient(135deg, #27fa00 0%, #1fc700 100%);
      color: #0a0a0a;
      padding: 0.375rem 0.875rem;
      border-radius: 8px;
      font-size: 0.85rem;
      font-weight: 700;
    }

    .service-user {
      color: #666;
      font-size: 0.85rem;
    }    .service-badge {
      background: rgba(39, 250, 0, 0.1);
      color: #27fa00;
      border: 1px solid rgba(39, 250, 0, 0.3);
      border-radius: 8px;
      padding: 0.375rem 0.875rem;
      font-size: 0.8rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .service-title {
      color: #ffffff;
      margin: 0 0 1rem 0;
      font-size: 1.1rem;
      font-weight: 600;
      line-height: 1.5;
      letter-spacing: 0.3px;
    }

    .service-body {
      color: #999;
      margin: 0 0 1.5rem 0;
      line-height: 1.7;
      font-size: 0.95rem;
    }

    .service-footer {
      display: flex;
      justify-content: flex-end;
      padding-top: 1rem;
      border-top: 1px solid rgba(39, 250, 0, 0.1);
    }

    .view-details-btn {
      background: transparent;
      color: #27fa00;
      border: none;
      padding: 0.5rem 0;
      font-size: 0.9rem;
      cursor: pointer;
      font-weight: 600;
      display: flex;
      align-items: center;
      gap: 0.5rem;
      transition: all 0.3s;
    }

    .view-details-btn svg {
      width: 16px;
      height: 16px;
      transition: transform 0.3s;
    }

    .view-details-btn:hover {
      color: #ffffff;
    }

    .view-details-btn:hover svg {
      transform: translateX(4px);
    }    /* Responsive */
    @media (max-width: 768px) {
      .hero-section h1 {
        font-size: 2rem;
      }

      .services-list {
        grid-template-columns: 1fr;
      }

      .results-info {
        flex-direction: column;
        gap: 1rem;
        align-items: flex-start;
      }
    }

    /* Modal Styles */
    .modal-overlay {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0, 0, 0, 0.85);
      backdrop-filter: blur(4px);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 1000;
      padding: 1rem;
      animation: fadeIn 0.2s ease-in-out;
    }

    @keyframes fadeIn {
      from {
        opacity: 0;
      }
      to {
        opacity: 1;
      }
    }

    .modal-content {
      background: linear-gradient(135deg, #1a1a1a 0%, #262626 100%);
      border: 1px solid rgba(39, 250, 0, 0.3);
      border-radius: 16px;
      max-width: 600px;
      width: 100%;
      max-height: 90vh;
      overflow-y: auto;
      box-shadow: 0 20px 60px rgba(39, 250, 0, 0.2);
      animation: slideUp 0.3s ease-out;
    }

    @keyframes slideUp {
      from {
        transform: translateY(20px);
        opacity: 0;
      }
      to {
        transform: translateY(0);
        opacity: 1;
      }
    }

    .modal-content::-webkit-scrollbar {
      width: 8px;
    }

    .modal-content::-webkit-scrollbar-track {
      background: #1a1a1a;
    }

    .modal-content::-webkit-scrollbar-thumb {
      background: rgba(39, 250, 0, 0.3);
      border-radius: 4px;
    }

    .modal-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 1.75rem 2rem;
      border-bottom: 1px solid rgba(39, 250, 0, 0.2);
    }

    .modal-title-section {
      display: flex;
      align-items: center;
      gap: 1rem;
    }

    .modal-header h2 {
      color: #27fa00;
      margin: 0;
      font-size: 1.5rem;
      font-weight: 700;
    }

    .modal-ticket-id {
      background: linear-gradient(135deg, #27fa00 0%, #1fc700 100%);
      color: #0a0a0a;
      padding: 0.375rem 0.875rem;
      border-radius: 8px;
      font-size: 0.85rem;
      font-weight: 700;
    }

    .modal-close-btn {
      background: rgba(39, 250, 0, 0.1);
      color: #27fa00;
      border: 1px solid rgba(39, 250, 0, 0.3);
      border-radius: 8px;
      width: 36px;
      height: 36px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.3s;
      padding: 0;
    }

    .modal-close-btn svg {
      width: 20px;
      height: 20px;
    }

    .modal-close-btn:hover {
      background: rgba(39, 250, 0, 0.2);
      border-color: #27fa00;
      transform: rotate(90deg);
    }

    .modal-body {
      padding: 2rem;
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }

    .modal-field {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }

    .modal-field label {
      color: #27fa00;
      font-size: 0.8rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .modal-value {
      color: #ffffff;
      margin: 0;
      padding: 0.875rem;
      background: #0a0a0a;
      border: 1px solid rgba(39, 250, 0, 0.1);
      border-radius: 8px;
      font-size: 0.95rem;
      line-height: 1.6;
    }

    .modal-description {
      white-space: pre-wrap;
      line-height: 1.8;
      min-height: 100px;
    }

    .modal-status-badge {
      background: rgba(39, 250, 0, 0.1);
      color: #27fa00;
      border: 1px solid rgba(39, 250, 0, 0.3);
      border-radius: 8px;
      padding: 0.625rem 1.25rem;
      font-size: 0.85rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      display: inline-block;
      width: fit-content;
    }

    .modal-footer {
      padding: 1.5rem 2rem;
      border-top: 1px solid rgba(39, 250, 0, 0.2);
      display: flex;
      justify-content: flex-end;
    }

    .modal-btn-close {
      background: transparent;
      color: #27fa00;
      border: 1px solid #27fa00;
      border-radius: 10px;
      padding: 0.875rem 2rem;
      font-size: 1rem;
      cursor: pointer;
      font-weight: 600;
      transition: all 0.3s;
    }

    .modal-btn-close:hover {
      background: rgba(39, 250, 0, 0.1);
      box-shadow: 0 0 16px rgba(39, 250, 0, 0.3);
    }

    @media (max-width: 768px) {
      .modal-content {
        max-width: 100%;
        margin: 0.5rem;
        border-radius: 12px;
      }

      .modal-header {
        padding: 1.25rem 1.5rem;
      }

      .modal-body {
        padding: 1.5rem;
      }

      .modal-footer {
        padding: 1.25rem 1.5rem;
      }

      .modal-header h2 {
        font-size: 1.25rem;
      }
    }
  `]
})
export class ServicesComponent {
  private readonly dataService = inject(DataService);

  query = '';
  pageTitle = 'Service Tickets & Announcements';
  selectedTicket: Post | null = null;

  // Search stream with debouncing
  private readonly search$ = new BehaviorSubject<string>('');
  // Combined state stream with loading and error handling
  readonly state$: Observable<ServiceState> = combineLatest([
    this.dataService.getPosts().pipe(
      map(posts => ({ posts, error: null, loading: false })),
      catchError(error => of({
        posts: [] as Post[],
        error: 'Failed to load service tickets. Please check your connection and try again.',
        loading: false
      })),
      startWith({ posts: [] as Post[], error: null, loading: true })
    ),
    this.search$.pipe(
      debounceTime(300),
      distinctUntilChanged()
    )
  ]).pipe(
    map(([dataState, searchTerm]) => {
      // Loading state
      if (dataState.loading) {
        return { posts: [], loading: true, error: null };
      }

      // Error state
      if (dataState.error) {
        return { posts: [], loading: false, error: dataState.error };
      }

      // Filter posts based on search
      const query = searchTerm.toLowerCase().trim();
      const filteredPosts = !query
        ? dataState.posts
        : dataState.posts.filter(p =>
            p.title.toLowerCase().includes(query) ||
            p.body.toLowerCase().includes(query)
          );

      return {
        posts: filteredPosts,
        loading: false,
        error: null
      };
    })
  );

  onSearchChange(value: string): void {
    this.search$.next(value || '');
  }

  clearSearch(): void {
    this.query = '';
    this.search$.next('');
  }

  retry(): void {
    window.location.reload();
  }
  trackByPostId(index: number, post: Post): number {
    return post.id;
  }

  viewTicketDetails(ticket: Post): void {
    this.selectedTicket = ticket;
    // Prevent body scroll when modal is open
    document.body.style.overflow = 'hidden';
  }

  closeModal(): void {
    this.selectedTicket = null;
    // Restore body scroll
    document.body.style.overflow = 'auto';
  }
}
