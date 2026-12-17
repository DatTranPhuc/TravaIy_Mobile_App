import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_CONFIG, apiRequest, setAuthToken } from './apiClient';

const USER_STORAGE_KEY = 'travaiy-user';

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  avatarInitials: string;
}

export interface AuthSession {
  user: AuthUser;
  token: string;
}

function buildInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'TV';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export const authService = {
  async login(email: string, password: string): Promise<AuthSession> {
    if (!API_CONFIG.useMock) {
      const session = await apiRequest<AuthSession>('/auth/login', {
        method: 'POST',
        body: { email, password },
        requiresAuth: false,
      });
      await setAuthToken(session.token);
      await AsyncStorage.setItem(USER_STORAGE_KEY, session.user.name);
      return session;
    }

    const displayName = email.includes('@') ? email.split('@')[0] : 'Hoàng Nam';
    const session: AuthSession = {
      token: `mock-jwt-${Date.now()}`,
      user: {
        id: 'user-1',
        name: displayName,
        email: email.trim(),
        avatarInitials: buildInitials(displayName),
      },
    };
    await setAuthToken(session.token);
    await AsyncStorage.setItem(USER_STORAGE_KEY, session.user.name);
    return session;
  },

  async register(name: string, email: string, password: string): Promise<AuthSession> {
    if (!API_CONFIG.useMock) {
      const session = await apiRequest<AuthSession>('/auth/register', {
        method: 'POST',
        body: { name, email, password },
        requiresAuth: false,
      });
      await setAuthToken(session.token);
      await AsyncStorage.setItem(USER_STORAGE_KEY, session.user.name);
      return session;
    }

    const trimmed = name.trim();
    const session: AuthSession = {
      token: `mock-jwt-${Date.now()}`,
      user: {
        id: `user-${Date.now()}`,
        name: trimmed,
        email: email.trim(),
        avatarInitials: buildInitials(trimmed),
      },
    };
    await setAuthToken(session.token);
    await AsyncStorage.setItem(USER_STORAGE_KEY, session.user.name);
    return session;
  },

  async socialLogin(provider: 'Google' | 'Apple'): Promise<AuthSession> {
    if (!API_CONFIG.useMock) {
      const session = await apiRequest<AuthSession>(`/auth/oauth/${provider.toLowerCase()}`, {
        method: 'POST',
        requiresAuth: false,
      });
      await setAuthToken(session.token);
      await AsyncStorage.setItem(USER_STORAGE_KEY, session.user.name);
      return session;
    }

    const name = provider === 'Google' ? 'Minh Anh' : 'Quốc Bảo';
    const session: AuthSession = {
      token: `mock-oauth-${provider.toLowerCase()}-${Date.now()}`,
      user: {
        id: `user-${provider.toLowerCase()}`,
        name,
        email: `${name.toLowerCase().replace(/\s+/g, '.')}@travaiy.app`,
        avatarInitials: buildInitials(name),
      },
    };
    await setAuthToken(session.token);
    await AsyncStorage.setItem(USER_STORAGE_KEY, session.user.name);
    return session;
  },

  async requestPasswordReset(emailOrPhone: string): Promise<{ sent: boolean }> {
    if (!API_CONFIG.useMock) {
      return apiRequest<{ sent: boolean }>('/auth/forgot-password', {
        method: 'POST',
        body: { emailOrPhone },
        requiresAuth: false,
      });
    }
    return { sent: true };
  },

  async logout(): Promise<void> {
    await setAuthToken(null);
  },
};
