import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError } from 'rxjs/operators';
import { throwError } from 'rxjs';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
    const authToken = localStorage.getItem('authToken');
    const router = inject(Router);
    let request = req;
    if (authToken) {
        request = req.clone({
            headers: req.headers.set('Authorization', `Bearer ${authToken}`)
        });
    }
    return next(request).pipe(
        catchError((err: HttpErrorResponse) => {
            // skip for login and register endpoints
            if (req.url.endsWith('/login') || req.url.endsWith('/register')) {
                return throwError(() => err);
            }

            // Auto logout if 401 response returned from api
            if (err.status === 401) {
                localStorage.removeItem('authToken');
                window.alert('Your session has expired or you have been logged out. Please log in again.');
                router.navigate(['/login']);
            }
            return throwError(() => err);
        })
    );
};