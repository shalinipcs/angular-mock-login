import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from './auth.service';

@Component({
  standalone: true,
  selector: 'app-home',
  imports: [CommonModule],
  template: `
    <main style="padding:2rem">
      <h2>Welcome{{ name ? ' ' + name : '' }}!</h2>
      <p>This is a mock-protected home page.</p>
      <button (click)="logout()">Logout</button>
    </main>
  `
})
export class HomeComponent {
  name: string | null = null;

  constructor(private auth: AuthService, private router: Router) {
    this.name = auth.getUserName();
  }

  logout() {
    this.auth.logout();
    this.router.navigateByUrl('/login');
  }
}
