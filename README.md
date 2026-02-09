# Frontend Utilities

This repository contains shared frontend utilities.

## Installation

```bash
npm install frontend-utils
```

## Modules

### Authentication Module

The authentication module (`auth.ts`) provides utilities for managing authentication tokens in your application using browser localStorage.

#### Overview

This module handles initialization, storage, and retrieval of authentication tokens. It ensures that authentication is properly initialized before any token operations are performed.

#### API Reference

##### `AuthConfig` Interface

Configuration object for authentication initialization.

```typescript
interface AuthConfig {
  tokenKey: string;
}
```

**Parameters:**
- `tokenKey` (string): The key used to store the authentication token in localStorage

**Example:**
```typescript
const config: AuthConfig = { tokenKey: 'app_auth_token' };
```

##### `initAuth(config: AuthConfig): void`

Initializes the authentication module with the provided configuration.

**Must be called before any other auth functions.**

**Parameters:**
- `config` (AuthConfig): Authentication configuration object

**Example:**
```typescript
import { initAuth } from './auth';

// Initialize at application startup
initAuth({ tokenKey: 'my_app_token' });
```

##### `setAuthToken(token: string): void`

Saves an authentication token to browser localStorage.

**Throws:** `Error` if authentication is not initialized

**Parameters:**
- `token` (string): The authentication token to store

**Example:**
```typescript
import { setAuthToken } from './auth';

// After successful login
setAuthToken('eyJhbGciOiJIUzI1NiIs...');
```

##### `getAuthToken(): string | null`

Retrieves the stored authentication token from localStorage.

**Returns:** The authentication token string, or `null` if no token is stored

**Throws:** `Error` if authentication is not initialized

**Example:**
```typescript
import { getAuthToken } from './auth';

const token = getAuthToken();
if (token) {
  // Use token for API requests
  headers.Authorization = `Bearer ${token}`;
}
```

##### `clearAuthToken(): void`

Removes the authentication token from localStorage.

**Useful for logout operations.**

**Throws:** `Error` if authentication is not initialized

**Example:**
```typescript
import { clearAuthToken } from './auth';

// On user logout
clearAuthToken();
```

#### Complete Usage Example

```typescript
import {
  initAuth,
  setAuthToken,
  getAuthToken,
  clearAuthToken,
} from './auth';

// 1. Initialize auth at app startup
initAuth({ tokenKey: 'app_token' });

// 2. After login, store the token
const loginResponse = await api.login(credentials);
setAuthToken(loginResponse.token);

// 3. Retrieve token for authenticated requests
const token = getAuthToken();
if (token) {
  const response = await api.getUser({
    headers: { Authorization: `Bearer ${token}` },
  });
}

// 4. On logout, clear the token
clearAuthToken();
```

#### Error Handling

All functions throw an error if `initAuth()` has not been called:

```typescript
import { getAuthToken } from './auth';

try {
  const token = getAuthToken(); // Error: "Auth not initialized"
} catch (error) {
  console.error(error.message);
}
```

#### Key Behaviors

- Tokens are stored in **browser localStorage** and persist across page refreshes
- All functions require prior initialization with `initAuth()`
- The module does not validate token format or expiration — it stores and retrieves strings as-is
- Suitable for storing JWT tokens, session tokens, or any string-based authentication credentials