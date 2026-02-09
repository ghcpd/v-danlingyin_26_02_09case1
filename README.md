# Frontend Utilities

This repository contains shared frontend utilities.

## Installation

```bash
npm install frontend-utils
## Authentication Utilities

This package provides utilities for managing authentication tokens using localStorage.

### Usage

First, initialize the auth configuration:

```typescript
import { initAuth, setAuthToken, getAuthToken, clearAuthToken } from 'frontend-utils/auth';

initAuth({ tokenKey: 'myAppToken' });
```

Then, you can set, get, and clear the token:

```typescript
setAuthToken('your-jwt-token');
const token = getAuthToken(); // 'your-jwt-token'
clearAuthToken();
```

### API Reference

- `initAuth(config: AuthConfig)`: Initializes the auth configuration with the token key.
- `setAuthToken(token: string)`: Saves the token to localStorage.
- `getAuthToken(): string | null`: Retrieves the token from localStorage.
- `clearAuthToken()`: Removes the token from localStorage.

Reference: [auth.ts](auth.ts)
