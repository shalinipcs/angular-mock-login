import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';

@Component({
  standalone: true,
  selector: 'app-dashboard',
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent {
  name: string | null = null;

  constructor(private auth: AuthService, private router: Router) {
    this.name = auth.getUserName();
  }

  logout() {
    this.auth.logout();
    this.router.navigateByUrl('/login');
  }
}
