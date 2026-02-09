# Frontend Utilities

This repository contains shared frontend utilities.

## Installation

```bash
npm install frontend-utils
```

## Authentication Utilities 🔒

This package provides simple authentication helpers that manage a token in `localStorage`.

### Key Features

- **`initAuth(config: AuthConfig)`**: Initialize the authentication library with a configuration object containing a `tokenKey` used for `localStorage`.
- **`setAuthToken(token: string)`**: Save the authentication token to `localStorage` using the configured key.
- **`getAuthToken(): string | null`**: Retrieve the current authentication token. Returns `null` if none is set.
- **`clearAuthToken()`**: Remove the stored authentication token.

### Usage Example

```ts
import { initAuth, setAuthToken, getAuthToken, clearAuthToken } from 'frontend-utils/auth';

// Initialize with a key for storing the token
initAuth({ tokenKey: 'myAppAuthToken' });

// Save a token
setAuthToken('abc123');

// Retrieve token
const token = getAuthToken();
console.log('Current token:', token);

// Clear token
clearAuthToken();
``` 

### Configuration

```ts
export interface AuthConfig {
  tokenKey: string; // The key under which the token is stored in localStorage
}
```

### Notes

All functions will throw an error if `initAuth` has not been called before usage. Be sure to initialize the library during your application startup.

> Refer to [`auth.ts`](./auth.ts) for implementation details.
