import { Injectable } from '@angular/core';
import { environment } from '../../../environment/environment';
import { HttpClient } from '@angular/common/http';
import { ApiResponse, Booking } from '../../../shared/models/booking.model';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { AuthResponse, User } from '../../../shared/models/user.model';

@Injectable({
  providedIn: 'root',
})
export class AuthService {

  private readonly baseUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  private userSubject = new BehaviorSubject<User | null>(null);
  user$ = this.userSubject.asObservable();

  register(payload: any): Observable<ApiResponse<AuthResponse>> {
    return this.http.post<ApiResponse<AuthResponse>>(
      `${this.baseUrl}/api/register`,
      payload
    ); 
  }

  confirmPassword(payload: any): Observable<ApiResponse<boolean>> {
    return this.http.post<ApiResponse<boolean>>(
      `${this.baseUrl}/api/reset-password`,
      payload
    ); 
  }
   forgotPassword(payload: any): Observable<ApiResponse<boolean>> {
    return this.http.post<ApiResponse<boolean>>(
      `${this.baseUrl}/api/forgot-password`,
      payload
    );
  }


  login(credentials: any) {
    return this.http.post<ApiResponse<AuthResponse>>(
      `${this.baseUrl}/api/login`,
      credentials
    );
  }

  saveAuthData(response: AuthResponse) {
    localStorage.setItem('accessToken', response.accessToken);
    localStorage.setItem('refreshToken', response.refreshToken);
    localStorage.setItem('user', JSON.stringify(response.user));
  }

  getToken(): string | null {
    return localStorage.getItem('accessToken');
  }

  logout(): Observable<any> {
    return this.http.post(
      `${this.baseUrl}/logout`,
      {},
      { withCredentials: true }
    ).pipe(
      tap(() => this.userSubject.next(null))
    );
  }

  getSession(): Observable<User> {
    return this.http.get<User>(
      `${this.baseUrl}/me`,
      { withCredentials: true }
    );
  }
  
   isLoggedIn(): boolean { return !!localStorage.getItem('accessToken'); }

  setUser(user: User | null) {
    this.userSubject.next(user);
  }

  getUserSnapshot(): User | null {
    return this.userSubject.value;
  }
  

  //  isAdmin(): boolean { return ['Admin', 'AirlineStaff'].includes(this.hasRole()); }

  hasRole(roles: string[]): boolean {
    const user = this.getUserSnapshot();
    return user ? roles.includes(user.roleName) : false;
  }

   isAuthenticated(): boolean {
    return !!localStorage.getItem('accessToken');
  }
  
}
