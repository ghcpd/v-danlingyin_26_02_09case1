// auth.ts

export interface AuthConfig {
  tokenKey: string;
}

let authConfig: AuthConfig | null = null;

/**
 * Initialize authentication configuration
 */
export function initAuth(config: AuthConfig): void {
  authConfig = config;
}

/**
 * Save authentication token
 */
export function setAuthToken(token: string): void {
  if (!authConfig) {
    throw new Error("Auth not initialized");
  }
  localStorage.setItem(authConfig.tokenKey, token);
}

/**
 * Retrieve authentication token
 */
export function getAuthToken(): string | null {
  if (!authConfig) {
    throw new Error("Auth not initialized");
  }
  return localStorage.getItem(authConfig.tokenKey);
}

/**
 * Clear authentication token
 */
export function clearAuthToken(): void {
  if (!authConfig) {
    throw new Error("Auth not initialized");
  }
  localStorage.removeItem(authConfig.tokenKey);
}