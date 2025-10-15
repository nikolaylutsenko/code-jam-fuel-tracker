import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WeatherService, WeatherForecast } from './weather.service';
import { AuthService } from './auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-weather',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './weather.component.html',
  styleUrl: './weather.component.scss'
})
export class WeatherComponent implements OnInit {
  forecasts: WeatherForecast[] | null = null;
  error: string | null = null;
  isLoggedIn: boolean = false;

  constructor(
    private weatherService: WeatherService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit() {
    this.authService.isLoggedIn$.subscribe(loggedIn => {
      this.isLoggedIn = loggedIn;
      if (loggedIn) {
        this.loadWeather();
      }
    });
  }

  loadWeather() {
    this.weatherService.getForecast().subscribe({
      next: data => {
        this.forecasts = data;
        this.error = null;
      },
      error: err => {
        console.error('Weather fetch error:', err);
        if (err.status === 401) {
          this.error = 'Please login to view the weather forecast.';
        } else {
          this.error = 'Failed to load weather forecast.';
        }
      }
    });
  }

  goToLogin() {
    this.router.navigate(['/login']);
  }
}
