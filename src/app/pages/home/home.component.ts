import { Component, inject } from '@angular/core';
import { AsyncPipe, DatePipe, UpperCasePipe, NgFor } from '@angular/common';
import { DataService } from '../../services/data.service';
import { TruncatePipe } from '../../pipes/truncate.pipe';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [NgFor, AsyncPipe, DatePipe, UpperCasePipe, TruncatePipe, RouterLink],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  private readonly data = inject(DataService);
  readonly now = new Date();

  // Using RxJS map (via getLatest method) to take first 5 posts
  readonly latest$ = this.data.getLatest(5);
}
