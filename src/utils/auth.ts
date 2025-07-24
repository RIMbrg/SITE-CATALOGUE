const ADMIN_KEY = 'ahsat_admin_token';

export async function loginAdmin(login: string, password: string): Promise<boolean> {
  try {
    const res = await fetch('http://185.183.35.80:3001/api/auth/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ login, password })
    });

    const data = await res.json();

    if (res.ok && data.token) {
      localStorage.setItem(ADMIN_KEY, data.token);
      return true;
    } else {
      console.error('Erreur de login :', data.error);
      return false;
    }
  } catch (error) {
    console.error('Erreur de connexion :', error);
    return false;
  }
}

export function logoutAdmin() {
  localStorage.removeItem(ADMIN_KEY);
}

export function isAdminLoggedIn(): boolean {
  return !!localStorage.getItem(ADMIN_KEY);
}

export function getAdminToken(): string | null {
  return localStorage.getItem(ADMIN_KEY);
}
