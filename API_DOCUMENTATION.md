# API Documentation

## Base URL
- **HTTPS**: `https://localhost:7235/api`
- **HTTP**: `http://localhost:5105/api` (requires disabling HTTPS redirect)

## Users Endpoints

### 1. Get All Users
Retrieve all users from the database.

**Endpoint**: `GET /Users`

**Request**:
```bash
curl -k -X 'GET' \
  'https://localhost:7235/api/Users' \
  -H 'accept: text/plain'
```

**Response**: `200 OK`
```json
[
  {
    "id": 1,
    "name": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "phoneNumber": "+1-555-0101",
    "createdAt": "2025-11-05T15:44:58.506Z"
  },
  {
    "id": 2,
    "name": "Jane",
    "lastName": "Smith",
    "email": "jane@example.com",
    "phoneNumber": "+1-555-0102",
    "createdAt": "2025-11-05T15:44:58.506Z"
  }
]
```

---

### 2. Get User by ID
Retrieve a specific user by their ID.

**Endpoint**: `GET /Users/{id}`

**Parameters**:
- `id` (path) - User ID (integer)

**Request**:
```bash
curl -k -X 'GET' \
  'https://localhost:7235/api/Users/1' \
  -H 'accept: text/plain'
```

**Response**: `200 OK`
```json
{
  "id": 1,
  "name": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "phoneNumber": "+1-555-0101",
  "createdAt": "2025-11-05T15:44:58.506Z"
}
```

**Error Response**: `404 Not Found`
```json
{
  "message": "User with ID 999 not found"
}
```

---

### 3. Create New User
Create a new user in the database.

**Endpoint**: `POST /Users`

**Request Body** (CreateUserDto):
```json
{
  "name": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "phoneNumber": "+1-555-0101"
}
```

**Field Validations**:
- `name`: **Required**, max 100 characters
- `lastName`: **Required**, max 100 characters
- `email`: **Required**, valid email format, max 200 characters, unique
- `phoneNumber`: **Optional**, valid phone format, max 20 characters

**⚠️ IMPORTANT**: Do NOT include `id` or `createdAt` - these are automatically generated!

**Request**:
```bash
curl -k -X 'POST' \
  'https://localhost:7235/api/Users' \
  -H 'accept: text/plain' \
  -H 'Content-Type: application/json' \
  -d '{
    "name": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "phoneNumber": "+1-555-0101"
  }'
```

**Response**: `201 Created`
```json
{
  "id": 3,
  "name": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "phoneNumber": "+1-555-0101",
  "createdAt": "2025-11-05T15:44:58.506Z"
}
```

**Headers**:
- `Location: /api/Users/3`

**Error Response**: `400 Bad Request`
```json
{
  "errors": {
    "Name": ["First name is required"],
    "Email": ["Invalid email format"]
  }
}
```

---

### 4. Update User
Update an existing user's information.

**Endpoint**: `PUT /Users/{id}`

**Parameters**:
- `id` (path) - User ID (integer)

**Request Body** (UpdateUserDto):
```json
{
  "name": "John",
  "lastName": "Smith",
  "email": "john.smith@example.com",
  "phoneNumber": "+1-555-9999"
}
```

**Field Validations**: Same as Create User

**⚠️ IMPORTANT**: Do NOT include `id` or `createdAt` in the request body!

**Request**:
```bash
curl -k -X 'PUT' \
  'https://localhost:7235/api/Users/1' \
  -H 'accept: text/plain' \
  -H 'Content-Type: application/json' \
  -d '{
    "name": "John",
    "lastName": "Smith",
    "email": "john.smith@example.com",
    "phoneNumber": "+1-555-9999"
  }'
```

**Response**: `204 No Content`

**Error Response**: `404 Not Found`
```json
{
  "message": "User with ID 999 not found"
}
```

**Error Response**: `400 Bad Request`
```json
{
  "errors": {
    "Email": ["Invalid email format"]
  }
}
```

---

### 5. Delete User
Delete a user from the database.

**Endpoint**: `DELETE /Users/{id}`

**Parameters**:
- `id` (path) - User ID (integer)

**Request**:
```bash
curl -k -X 'DELETE' \
  'https://localhost:7235/api/Users/1' \
  -H 'accept: text/plain'
```

**Response**: `204 No Content`

**Error Response**: `404 Not Found`
```json
{
  "message": "User with ID 999 not found"
}
```

---

## Common Response Codes

| Code | Description |
|------|-------------|
| 200 | OK - Request successful |
| 201 | Created - Resource created successfully |
| 204 | No Content - Request successful, no content returned |
| 400 | Bad Request - Validation error |
| 404 | Not Found - Resource not found |
| 500 | Internal Server Error - Server error |

---

## Data Transfer Objects (DTOs)

### CreateUserDto
Used for creating new users (POST /Users)

```json
{
  "name": "string (required, max 100)",
  "lastName": "string (required, max 100)",
  "email": "string (required, email format, max 200)",
  "phoneNumber": "string (optional, phone format, max 20)"
}
```

### UpdateUserDto
Used for updating users (PUT /Users/{id})

```json
{
  "name": "string (required, max 100)",
  "lastName": "string (required, max 100)",
  "email": "string (required, email format, max 200)",
  "phoneNumber": "string (optional, phone format, max 20)"
}
```

### User (Response Model)
Full user object returned from GET requests

```json
{
  "id": "integer (auto-generated)",
  "name": "string",
  "lastName": "string",
  "email": "string",
  "phoneNumber": "string | null",
  "createdAt": "datetime (auto-generated)"
}
```

---

## Testing with Swagger

Access Swagger UI at: **https://localhost:7235/swagger**

1. Accept the SSL certificate warning
2. Click on an endpoint to expand it
3. Click "Try it out"
4. Enter request data
5. Click "Execute"

---

## Important Notes

### SSL Certificates
- Backend uses self-signed certificates in development
- Use `-k` flag with curl to ignore SSL warnings
- Accept certificate in browser when first accessing

### Auto-Generated Fields
**Never include these in POST/PUT requests**:
- `id` - Auto-incremented by database
- `createdAt` - Set automatically to current UTC time

### Email Uniqueness
- Email addresses must be unique
- Attempting to create/update with duplicate email will fail

### Phone Number Format
- Optional field
- Should follow valid phone number format
- Example: `+1-555-0101`

### CORS
Frontend must be running on:
- `http://localhost:5173` or
- `https://localhost:5173`

---

## Quick Test Script

Save as `test-users-api.sh`:

```bash
#!/bin/bash

BASE_URL="https://localhost:7235/api/Users"

echo "=== Testing Users API ==="

echo -e "\n1. Get all users:"
curl -k -X GET "$BASE_URL" -H 'accept: text/plain'

echo -e "\n\n2. Create new user:"
curl -k -X POST "$BASE_URL" \
  -H 'accept: text/plain' \
  -H 'Content-Type: application/json' \
  -d '{
    "name": "Test",
    "lastName": "User",
    "email": "test@example.com",
    "phoneNumber": "+1-555-TEST"
  }'

echo -e "\n\n3. Get user by ID (1):"
curl -k -X GET "$BASE_URL/1" -H 'accept: text/plain'

echo -e "\n\nDone!"
```

Make executable and run:
```bash
chmod +x test-users-api.sh
./test-users-api.sh
```
