export interface AuthState {
  isAuthenticated: boolean;
  userEmail?: string;
  loginTime?: string;
}

const AUTH_STORAGE_KEY = 'abtalks_auth_v1';

export const getAuthState = (): AuthState => {
  if (typeof window === 'undefined') {
    return { isAuthenticated: true };
  }
  try {
    const stored = localStorage.getItem(AUTH_STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      return {
        isAuthenticated: typeof parsed.isAuthenticated === 'boolean' ? parsed.isAuthenticated : true,
        userEmail: parsed.userEmail || 'aarav.sharma@iitb.ac.in',
        loginTime: parsed.loginTime,
      };
    }
  } catch (e) {
    console.error('Failed to read auth state from localStorage:', e);
  }
  // Default to authenticated for prototype initialization
  return { isAuthenticated: true, userEmail: 'aarav.sharma@iitb.ac.in' };
};

export const saveAuthState = (state: AuthState): void => {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(state));
    window.dispatchEvent(new Event('abtalks-auth-updated'));
  } catch (e) {
    console.error('Failed to save auth state to localStorage:', e);
  }
};

export const loginStudent = (email: string = 'aarav.sharma@iitb.ac.in'): void => {
  saveAuthState({
    isAuthenticated: true,
    userEmail: email,
    loginTime: new Date().toISOString(),
  });
};

export const logoutStudent = (): void => {
  saveAuthState({
    isAuthenticated: false,
  });
};
