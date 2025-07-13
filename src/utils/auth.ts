// Gestion simple de la session admin avec localStorage

const ADMIN_KEY = 'ahsat_admin_logged_in';

export function loginAdmin(login: string, password: string): boolean {
  if (login === 'admin' && password === 'ahs@t2025') {
    localStorage.setItem(ADMIN_KEY, 'true');
    return true;
  }
  return false;
}

export function logoutAdmin() {
  localStorage.removeItem(ADMIN_KEY);
}

export function isAdminLoggedIn(): boolean {
  return localStorage.getItem(ADMIN_KEY) === 'true';
} 