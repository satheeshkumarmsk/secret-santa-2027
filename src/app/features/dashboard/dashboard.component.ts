import { Component, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { AuthService } from '../../core/auth.service';
import { environment } from '../../../environments/environment';
@Component({ standalone: true, template: `
  <section class="welcome"><div><span class="eyebrow">LET THE MAGIC BEGIN</span><h1>Welcome, {{auth.user()?.name}}! ✨</h1><p>Your little acts of kindness make Christmas brighter.</p></div><div class="gift-art">🎁</div></section>
  <div class="section-heading"><div><h2>Your task centre</h2><p>Keep track of the surprises in motion.</p></div><a class="primary" href="/tasks">Open tasks</a></div>
  <div class="stat-grid"><article class="stat"><span>Created by me</span><strong>{{createdCount}}</strong><small>Tasks you've sent</small></article><article class="stat"><span>Assigned to me</span><strong>{{assignedCount}}</strong><small>Tasks waiting for you</small></article><article class="stat"><span>Completed</span><strong>{{completedCount}}</strong><small>Good deeds delivered</small></article><article class="stat"><span>In progress</span><strong>{{progressCount}}</strong><small>Surprises underway</small></article></div>
  <section class="panel"><h2>How the game works</h2><div class="steps"><div>🎯 <b>Create a task</b><small>It is sent automatically to your assigned person.</small></div><div>📸 <b>Share progress</b><small>Add updates, photos and a little context.</small></div><div>💌 <b>Spread the magic</b><small>The task creator gets notified by email.</small></div></div></section>
  ` })
export class DashboardComponent { auth=inject(AuthService); private http=inject(HttpClient); createdCount=0; assignedCount=0; completedCount=0; progressCount=0; ngOnInit(){this.http.get<any[]>(`${environment.apiUrl}/tasks?view=created`).subscribe(x=>this.createdCount=x.length);this.http.get<any[]>(`${environment.apiUrl}/tasks?view=assigned`).subscribe(x=>{this.assignedCount=x.length;this.completedCount=x.filter(t=>t.status==='COMPLETED').length;this.progressCount=x.filter(t=>t.status==='IN_PROGRESS').length;});} }
