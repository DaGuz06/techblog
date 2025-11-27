import { getUserByUsername } from './data';
import type { User } from './data';

const AUTH_KEY = 'auth_user';

export function getCurrentUser(): User | null {
    const stored = sessionStorage.getItem(AUTH_KEY);
    return stored ? JSON.parse(stored) : null;
}

export function isLoggedIn(): boolean {
    return getCurrentUser() !== null;
}

export function hasRole(role: 'admin' | 'editor'): boolean {
    const user = getCurrentUser();
    if (!user) return false;
    if (role === 'admin') return user.role === 'admin';
    if (role === 'editor') return user.role === 'admin' || user.role === 'editor';
    return false;
}

export function login(password: string, username: string = 'admin'): boolean {
    const user = getUserByUsername(username);
    if (user && user.password === password) {
        sessionStorage.setItem(AUTH_KEY, JSON.stringify(user));
        return true;
    }
    return false;
}

export function logout(): void {
    sessionStorage.removeItem(AUTH_KEY);
    window.location.href = '/';
}
