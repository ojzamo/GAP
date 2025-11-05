# API Services

This folder contains all API service modules for communicating with the backend.

## Structure

```
api/
├── config.js          # API configuration (base URL, endpoints, headers)
├── userService.js     # User-related API calls
├── index.js          # Main export file
└── README.md         # This file
```

## Configuration

The API base URL is configured in `config.js`:

- **Default**: `https://localhost:7235/api` (HTTPS)
- **Alternative**: `http://localhost:5105/api` (HTTP - requires disabling HTTPS redirect)
- **Environment Variable**: Set `VITE_API_BASE_URL` to override

### Example `.env` file:
```
VITE_API_BASE_URL=https://localhost:7235/api
```

**Note**: The backend uses HTTPS by default. You may need to accept the self-signed certificate in your browser first by visiting https://localhost:7235/swagger

## User Service

All user-related API endpoints are in `userService.js`.

### Available Functions

#### `getAllUsers()`
Fetch all users from the database.

```javascript
import { getAllUsers } from '../api/userService';

const users = await getAllUsers();
```

**curl equivalent:**
```bash
curl -k -X 'GET' \
  'https://localhost:7235/api/Users' \
  -H 'accept: text/plain'
```
(Note: `-k` flag ignores SSL certificate warnings in development)

---

#### `getUserById(id)`
Fetch a single user by ID.

```javascript
import { getUserById } from '../api/userService';

const user = await getUserById(1);
```

**curl equivalent:**
```bash
curl -X 'GET' \
  'http://localhost:5105/api/Users/1' \
  -H 'accept: text/plain'
```

---

#### `createUser(userData)`
Create a new user.

```javascript
import { createUser } from '../api/userService';

const newUser = await createUser({
  name: 'John',
  lastName: 'Doe',
  email: 'john@example.com',
  phoneNumber: '+1-555-0101'
});
```

**curl equivalent:**
```bash
curl -X 'POST' \
  'http://localhost:5105/api/Users' \
  -H 'accept: text/plain' \
  -H 'Content-Type: application/json' \
  -d '{
    "name": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "phoneNumber": "+1-555-0101"
  }'
```

---

#### `updateUser(id, userData)`
Update an existing user.

```javascript
import { updateUser } from '../api/userService';

await updateUser(1, {
  name: 'John',
  lastName: 'Smith',
  email: 'john.smith@example.com',
  phoneNumber: '+1-555-0102'
});
```

**curl equivalent:**
```bash
curl -X 'PUT' \
  'http://localhost:5105/api/Users/1' \
  -H 'accept: text/plain' \
  -H 'Content-Type: application/json' \
  -d '{
    "name": "John",
    "lastName": "Smith",
    "email": "john.smith@example.com",
    "phoneNumber": "+1-555-0102"
  }'
```

---

#### `deleteUser(id)`
Delete a user.

```javascript
import { deleteUser } from '../api/userService';

await deleteUser(1);
```

**curl equivalent:**
```bash
curl -X 'DELETE' \
  'http://localhost:5105/api/Users/1' \
  -H 'accept: text/plain'
```

## Error Handling

All API functions throw errors with descriptive messages on failure:

```javascript
try {
  const users = await getAllUsers();
} catch (error) {
  console.error('Failed to fetch users:', error.message);
}
```

## Usage in Components

### Option 1: Import specific functions
```javascript
import { getAllUsers, createUser } from '../api/userService';
```

### Option 2: Import from index
```javascript
import { getAllUsers, createUser } from '../api';
```

## Adding New Services

To add a new service (e.g., for products):

1. Create `productService.js` in this folder
2. Define functions similar to `userService.js`
3. Export functions in `index.js`
4. Update this README with documentation

## Testing with curl

All API endpoints can be tested directly using the curl commands provided above. Make sure:

1. Backend is running on `http://localhost:5105`
2. Database is seeded with initial data
3. CORS is properly configured

## Notes

- All requests use `application/json` content type
- All responses are in JSON format
- The backend uses `text/plain` for accept headers
- PUT and DELETE operations return 204 No Content on success
