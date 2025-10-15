import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private loggedIn = new BehaviorSubject<boolean>(false);
  private csrfToken: string | null = null;
  private apiBaseUrl = 'http://localhost:5531'; // For local dev
  private initialized = false;

  constructor(private http: HttpClient) {
    this.checkAuthStatus();
  }

  get isLoggedIn$(): Observable<boolean> {
    return this.loggedIn.asObservable();
  }

  getCsrfToken(): string | null {
    return this.csrfToken;
  }

  fetchCsrfToken(): Observable<any> {
    return this.http.get<{ token: string }>(`${this.apiBaseUrl}/auth/csrf`, { withCredentials: true }).pipe(
      tap(res => {
        this.csrfToken = res.token;
      })
    );
  }

  login(email: string, password: string): Observable<any> {
    const headers = this.csrfToken
      ? new HttpHeaders({ 'X-XSRF-TOKEN': this.csrfToken })
      : undefined;
    return this.http.post(`${this.apiBaseUrl}/auth/login`, { Email: email, Password: password }, { headers, withCredentials: true }).pipe(
      tap(() => this.loggedIn.next(true))
    );
  }

  register(email: string, password: string): Observable<any> {
    const headers = this.csrfToken
      ? new HttpHeaders({ 'X-XSRF-TOKEN': this.csrfToken })
      : undefined;
    return this.http.post(`${this.apiBaseUrl}/auth/register`, { Email: email, Password: password }, { headers, withCredentials: true }).pipe(
      tap(() => this.loggedIn.next(true))
    );
  }

  logout(): Observable<any> {
    const headers = this.csrfToken
      ? new HttpHeaders({ 'X-XSRF-TOKEN': this.csrfToken })
      : undefined;
    return this.http.post(`${this.apiBaseUrl}/auth/logout`, {}, { headers, withCredentials: true }).pipe(
      tap(() => this.loggedIn.next(false))
    );
  }

  checkAuthStatus(): void {
    if (this.initialized) return;
    this.initialized = true;

    this.http.get<{ isAuthenticated: boolean }>(`${this.apiBaseUrl}/auth/status`, { withCredentials: true })
      .subscribe({
        next: (response) => {
          this.loggedIn.next(response.isAuthenticated);
          if (response.isAuthenticated) {
            // Fetch CSRF token if authenticated
            this.fetchCsrfToken().subscribe();
          }
        },
        error: (err) => {
          console.error('Failed to check auth status:', err);
          this.loggedIn.next(false);
        }
      });
  }
}
