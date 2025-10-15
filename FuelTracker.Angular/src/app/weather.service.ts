import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface WeatherForecast {
  date: string;
  temperatureC: number;
  temperatureF: number;
  summary: string;
}

@Injectable({ providedIn: 'root' })
export class WeatherService {
  private apiBaseUrl = 'http://localhost:5531'; // For local dev

  constructor(private http: HttpClient) {}

  getForecast(): Observable<WeatherForecast[]> {
    return this.http.get<WeatherForecast[]>(`${this.apiBaseUrl}/weatherforecast`, {
      withCredentials: true
    });
  }
}
