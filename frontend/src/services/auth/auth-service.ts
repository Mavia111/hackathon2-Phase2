import { apiClient } from '../api/client';
import { getCookie, setCookie, deleteCookie, isTokenExpired, decodeJWT } from '@/utils/auth/jwt';

class AuthService {
  private refreshTokenPromise: Promise<string> | null = null;

  /**
   * Refresh the JWT token using the refresh token
   */
  async refreshToken(): Promise<string> {
    // Prevent multiple simultaneous refresh requests
    if (this.refreshTokenPromise) {
      return this.refreshTokenPromise;
    }

    try {
      this.refreshTokenPromise = this.performRefresh();
      const newToken = await this.refreshTokenPromise;
      return newToken;
    } finally {
      this.refreshTokenPromise = null;
    }
  }

  private async performRefresh(): Promise<string> {
    try {
      // Get the refresh token (this might be stored differently based on your auth setup)
      const refreshToken = getCookie('better-auth-refresh-token');

      if (!refreshToken) {
        throw new Error('No refresh token available');
      }

      // Call the refresh endpoint
      const response = await fetch('/api/auth/refresh', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ refreshToken }),
      });

      if (!response.ok) {
        // If refresh fails, clear tokens and redirect to login
        this.clearTokens();
        throw new Error('Token refresh failed');
      }

      const data = await response.json();

      // Update the session token
      if (data.token) {
        // Set the new token (HTTP-only cookie would be set by the server)
        // For client-side, we rely on the server setting the cookie
        return data.token;
      } else {
        throw new Error('Invalid refresh response');
      }
    } catch (error) {
      console.error('Error refreshing token:', error);
      this.clearTokens();
      throw error;
    }
  }

  /**
   * Handle logout functionality
   */
  async logout(): Promise<void> {
    try {
      // Call the logout endpoint to invalidate the session on the server
      await fetch('/api/auth/logout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          // Include the token in case the server needs it to invalidate the session
          'Authorization': `Bearer ${getCookie('better-auth-session-token')}`
        },
      });

      // Clear all authentication tokens/cookies
      this.clearTokens();

      // Redirect to signin page (this would typically be handled by the calling component)
      // window.location.href = '/signin';
    } catch (error) {
      console.error('Error during logout:', error);
      // Even if the server logout fails, we should clear local tokens
      this.clearTokens();
      throw error;
    }
  }

  /**
   * Clear all authentication tokens
   */
  private clearTokens(): void {
    deleteCookie('better-auth-session-token');
    deleteCookie('better-auth-refresh-token');
  }

  /**
   * Check if the session is still valid
   */
  async isSessionValid(): Promise<boolean> {
    const token = getCookie('better-auth-session-token');

    if (!token) {
      return false;
    }

    // If the token is not expired, session is valid
    if (!isTokenExpired(token)) {
      return true;
    }

    // If the token is expired, try to refresh it
    try {
      await this.refreshToken();
      return true;
    } catch (error) {
      // If refresh fails, session is not valid
      return false;
    }
  }

  /**
   * Get the current user's info from the token
   */
  getCurrentUser(): { id: string; email: string; name?: string } | null {
    const token = getCookie('better-auth-session-token');

    if (!token) {
      return null;
    }

    const decoded = decodeJWT(token);

    if (!decoded) {
      return null;
    }

    return {
      id: decoded.userId || decoded.id,
      email: decoded.email,
      name: decoded.name
    };
  }
}

export const authService = new AuthService();