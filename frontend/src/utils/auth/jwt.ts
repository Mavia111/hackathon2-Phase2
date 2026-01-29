/**
 * Utility functions for handling JWT tokens
 */

// Function to get a cookie by name
export function getCookie(name: string): string | undefined {
  if (typeof window !== 'undefined') {
    // Client-side
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop()?.split(';').shift();
  } else {
    // Server-side (in Next.js middleware or API routes)
    // This would typically be handled differently depending on the context
    console.warn('getCookie called on server-side - implementation may vary');
    return undefined;
  }
}

// Function to set a cookie
export function setCookie(name: string, value: string, days?: number): void {
  if (typeof window !== 'undefined') {
    let expires = '';
    if (days) {
      const date = new Date();
      date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
      expires = `; expires=${date.toUTCString()}`;
    }
    document.cookie = `${name}=${value || ''}${expires}; path=/`;
  }
}

// Function to delete a cookie
export function deleteCookie(name: string): void {
  if (typeof window !== 'undefined') {
    document.cookie = `${name}=; Max-Age=-99999999;`;
  }
}

// Function to decode a JWT token
export function decodeJWT(token: string): any {
  try {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split('')
        .map(c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    );

    return JSON.parse(jsonPayload);
  } catch (error) {
    console.error('Error decoding JWT:', error);
    return null;
  }
}

// Function to check if a JWT token is expired
export function isTokenExpired(token: string): boolean {
  if (!token) return true;

  const decoded = decodeJWT(token);
  if (!decoded || !decoded.exp) return true;

  const currentTime = Math.floor(Date.now() / 1000);
  return decoded.exp < currentTime;
}

// Function to get token expiration time
export function getTokenExpiration(token: string): number | null {
  if (!token) return null;

  const decoded = decodeJWT(token);
  if (!decoded || !decoded.exp) return null;

  return decoded.exp;
}