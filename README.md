# Frontend Utilities

This repository contains shared frontend utilities.

## Installation

```bash
npm install frontend-utils
```

## Authentication Utility

The `auth` module provides simple token-based authentication helpers for frontend applications.

### Features

- **`initAuth(config: AuthConfig)`**: Initialize authentication with a configuration object specifying the storage key.
- **`setAuthToken(token: string)`**: Save an authentication token to `localStorage`.
- **`getAuthToken(): string | null`**: Retrieve the current authentication token from `localStorage`.
- **`clearAuthToken()`**: Remove the authentication token from `localStorage`.

### Usage Example

```ts
import { initAuth, setAuthToken, getAuthToken, clearAuthToken } from 'frontend-utils/auth';

// Initialize with a token key
initAuth({ tokenKey: 'my-app-token' });

// Save token
setAuthToken('abc123');

// Retrieve token
const token = getAuthToken();
console.log(token); // 'abc123'

// Clear token
clearAuthToken();
```

### AuthConfig

```ts
export interface AuthConfig {
  tokenKey: string; // Key used to store the token in localStorage
}
```

This module is essential for managing authentication state in client-side applications and relies on the browser's `localStorage` for persistence.
