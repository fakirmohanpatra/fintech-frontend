import { User } from './../models/user';
import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { environment } from "../../environments/environment";
import { tap } from "rxjs";
import { jwtDecode } from 'jwt-decode';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
    private apiUrl = environment.apiUrl + '/auth';

    constructor(private http: HttpClient) { }

    login(credentials: { email: string; password: string }) {
        return this.http.post<{ token: string }>(`${this.apiUrl}/login`, credentials)
            .pipe(
                tap(response => {
                    localStorage.setItem('authToken', response.token);
                })
            );
    }

    getToken() {
        return localStorage.getItem('authToken');
    }

    getRole(): string | null {
        const token = this.getToken();
        if (!token) return null;
        const decoded: any = jwtDecode(token);
        return decoded["role"] || null;
    }

    isLoggedIn(){
        return !!this.getToken();
    }

    logout() {
        localStorage.removeItem('authToken');
    }

    register(user: User) {
        return this.http.post(`${this.apiUrl}/register`, user);
    }
}