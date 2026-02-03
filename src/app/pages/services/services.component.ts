import { Component, inject } from '@angular/core';
import { AsyncPipe, NgFor, NgIf, UpperCasePipe } from '@angular/common';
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
  imports: [FormsModule, NgFor, NgIf, AsyncPipe, UpperCasePipe, TruncatePipe],
  templateUrl: './services.component.html',
  styleUrls: ['./services.component.css']
})
export class ServicesComponent {
  private readonly dataService = inject(DataService);

  query = '';
  pageTitle = 'Service Tickets & Announcements';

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
}
