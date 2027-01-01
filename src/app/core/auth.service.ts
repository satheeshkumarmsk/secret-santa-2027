import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { environment } from '../../environments/environment';
export interface SessionUser { id: string; name: string; email: string; role: 'ADMIN' | 'CHILD'; assignedChildId?: string | null; }
@Injectable({ providedIn: 'root' })
export class AuthService {
  readonly user = signal<SessionUser | null>(this.readUser());
  constructor(private http: HttpClient) {}
  login(email: string, password: string): Observable<{token:string; user:SessionUser}> {
    return this.http.post<{token:string; user:SessionUser}>(`${environment.apiUrl}/auth/login`, { email, password }).pipe(tap(result => { localStorage.setItem('ss_token', result.token); localStorage.setItem('ss_user', JSON.stringify(result.user)); this.user.set(result.user); }));
  }
  token(): string | null { return localStorage.getItem('ss_token'); }
  logout(): void { localStorage.removeItem('ss_token'); localStorage.removeItem('ss_user'); this.user.set(null); }
  private readUser(): SessionUser | null { try { return JSON.parse(localStorage.getItem('ss_user') || 'null') as SessionUser | null; } catch { return null; } }
}
