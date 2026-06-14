import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AuthService } from './auth.service';

@Component({
  standalone: true,
  selector: 'app-login',
  imports: [CommonModule, FormsModule],
  template: `
    <main style="display:flex;justify-content:center;align-items:center;height:80vh;">
      <form (ngSubmit)="submit()" style="width:360px;border:1px solid #ddd;padding:20px;border-radius:8px;">
        <h2 style="margin:0 0 12px">Mock Login</h2>
        <div style="margin-bottom:8px">
          <label>User ID</label>
          <input name="userId" [(ngModel)]="userId" class="form-control" />
        </div>
        <div style="margin-bottom:12px">
          <label>Password</label>
          <input name="password" type="password" [(ngModel)]="password" class="form-control" />
        </div>
        <div style="display:flex;gap:8px;align-items:center">
          <button type="submit">Login</button>
          <span *ngIf="error" style="color:#b00020">{{ error }}</span>
        </div>
        <p style="margin-top:12px;font-size:0.9rem;color:#666">Try <strong>admin</strong>/<strong>password</strong> or <strong>user1</strong>/<strong>pass1</strong></p>
      </form>
    </main>
  `
})
export class LoginComponent {
  userId = '';
  password = '';
  error: string | null = null;

  constructor(private auth: AuthService, private router: Router) {}

  async submit() {
    this.error = null;
    const ok = await this.auth.login(this.userId, this.password);
    if (ok) {
      this.router.navigateByUrl('/dashboard');
    } else {
      this.error = 'Invalid user id or password';
    }
  }
}
