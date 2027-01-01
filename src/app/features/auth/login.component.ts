import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/auth.service';
@Component({ standalone: true, imports: [FormsModule], template: `<div class="login-wrap"><form class="login-card" (ngSubmit)="submit()"><div class="login-icon">🎅</div><h1>Welcome RagasiYa</h1><p>Sign in to your Secret Santa account</p><label>Email<input type="email" name="email" [(ngModel)]="email" required></label><label>Password<input type="password" name="password" [(ngModel)]="password" required></label>@if(error){<div class="error">{{error}}</div>}<button class="primary full" [disabled]="loading">{{loading ? 'Signing in…' : 'Sign in'}}</button></form></div>` })
export class LoginComponent { private auth=inject(AuthService); private router=inject(Router); email=''; password=''; error=''; loading=false; submit(){this.loading=true;this.error='';this.auth.login(this.email,this.password).subscribe({next:r=>this.router.navigateByUrl(r.user.role==='ADMIN'?'/dashboard':'/dashboard'),error:e=>{this.error=e.error?.message||'Unable to sign in';this.loading=false;}});} }
