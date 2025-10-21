import { CanActivate, Router } from '@angular/router';
import { Injectable } from "@angular/core";
import { AuthService } from './auth.service';

@Injectable({ providedIn: 'root' })
export class AdminGuard implements CanActivate {
    constructor(private authService: AuthService, private router: Router) {}

    canActivate(): boolean {
        const role = this.authService.getRole();
        if (role === 'Admin') {
            return true;
        }
        this.router.navigate(['/dashboard']); // redirect to dashboard if not admin
        return false;
    }
}