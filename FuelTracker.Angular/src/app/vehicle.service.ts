import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AuthService } from './auth.service';

export interface Vehicle {
  id: number;
  userId: string;
  name: string;
  make?: string;
  model?: string;
  year?: number;
  fuelType?: string;
}

export interface AddVehicleRequest {
  name: string;
  make?: string;
  model?: string;
  year?: number;
  fuelType?: string;
}

export interface UpdateVehicleRequest {
  name?: string;
  make?: string;
  model?: string;
  year?: number;
  fuelType?: string;
}

@Injectable({ providedIn: 'root' })
export class VehicleService {
  private apiBaseUrl = 'http://localhost:5531'; // For local dev

  constructor(private http: HttpClient, private authService: AuthService) {}

  private getHeaders(): HttpHeaders {
    const csrfToken = this.authService.getCsrfToken();
    return csrfToken
      ? new HttpHeaders({ 'X-XSRF-TOKEN': csrfToken })
      : new HttpHeaders();
  }

  getVehicles(): Observable<Vehicle[]> {
    return this.http.get<Vehicle[]>(`${this.apiBaseUrl}/vehicles`, {
      headers: this.getHeaders(),
      withCredentials: true
    });
  }

  addVehicle(vehicle: AddVehicleRequest): Observable<Vehicle> {
    return this.http.post<Vehicle>(`${this.apiBaseUrl}/vehicles`, vehicle, {
      headers: this.getHeaders(),
      withCredentials: true
    });
  }

  updateVehicle(id: number, vehicle: UpdateVehicleRequest): Observable<Vehicle> {
    return this.http.put<Vehicle>(`${this.apiBaseUrl}/vehicles/${id}`, vehicle, {
      headers: this.getHeaders(),
      withCredentials: true
    });
  }

  deleteVehicle(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiBaseUrl}/vehicles/${id}`, {
      headers: this.getHeaders(),
      withCredentials: true
    });
  }
}
