import { Component } from '@angular/core';
import { DatePipe, UpperCasePipe } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [DatePipe, UpperCasePipe],
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.css']
})
export class AboutComponent {
  readonly now = new Date();
  readonly pageTitle = 'About Community Help Desk Portal';
  readonly missionTitle = 'Our Mission & Vision';
  readonly systemInfoTitle = 'System Information';
}
