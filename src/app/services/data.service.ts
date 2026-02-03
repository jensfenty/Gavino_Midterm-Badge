import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { catchError, map, shareReplay, delay, tap } from 'rxjs/operators';

export interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

export interface DataState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

@Injectable({ providedIn: 'root' })
export class DataService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'https://jsonplaceholder.typicode.com/posts';

  // Cache the result so multiple subscribers/components don't refetch
  private readonly cachedPosts$: Observable<Post[]> = this.http
    .get<Post[]>(this.apiUrl)
    .pipe(
      // Add small delay to demonstrate loading state
      delay(500),
      catchError((error) => {
        console.error('Error fetching posts:', error);
        return throwError(() => error);
      }),
      shareReplay(1)
    );

  getPosts(): Observable<Post[]> {
    return this.cachedPosts$;
  }

  getLatest(n: number): Observable<Post[]> {
    return this.getPosts().pipe(map((posts) => posts.slice(0, n)));
  }
}
