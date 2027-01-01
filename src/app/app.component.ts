import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { AuthService } from './core/auth.service';
@Component({ selector: 'app-root', standalone: true, imports: [RouterOutlet, RouterLink], template: `
  @if (auth.user(); as user) {
    <div class="shell"><aside class="sidebar"><div class="brand">🎄 RagasiYa Santa</div><div class="user-mini">{{user.name}}<small>{{user.role}}</small></div>
      <a routerLink="/dashboard">Overview</a><a routerLink="/tasks">{{user.role === 'ADMIN' ? 'All tasks' : 'My tasks'}}</a><a routerLink="/chat">Common chat</a>
      @if (user.role === 'ADMIN') { <a routerLink="/admin/users">Participants</a> }
      <button class="logout" (click)="logout()">Sign out</button>
    </aside><main class="main"><header><span>Secret Santa Game</span><span>🎁 Make someone's day</span></header><router-outlet /></main></div>
  } @else { <router-outlet /> }
` })
export class AppComponent { auth = inject(AuthService); private router = inject(Router); logout() { this.auth.logout(); this.router.navigateByUrl('/login'); } }
