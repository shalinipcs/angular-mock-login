import { Injectable, signal } from '@angular/core';

interface MockUser {
  id: string;
  password: string;
  name?: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private _user = signal<string | null>(null);

  // A small set of mock users
  private mockUsers: MockUser[] = [
    { id: 'admin', password: 'password', name: 'Administrator' },
    { id: 'user1', password: 'pass1', name: 'Alice' },
    { id: 'user2', password: 'pass2', name: 'Bob' }
  ];

  get user() {
    return this._user;
  }

  isLoggedIn(): boolean {
    return !!this._user();
  }

  // Mock login: verifies userId and password against `mockUsers`.
  login(userId: string, password: string): Promise<boolean> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const found = this.mockUsers.find(u => u.id === userId && u.password === password);
        if (found) {
          this._user.set(found.id);
          resolve(true);
        } else {
          resolve(false);
        }
      }, 250);
    });
  }

  logout() {
    this._user.set(null);
  }

  getUserName(): string | null {
    const id = this._user();
    if (!id) return null;
    const found = this.mockUsers.find(u => u.id === id);
    return found?.name ?? id;
  }
}
