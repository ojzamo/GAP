# Troubleshooting Guide

## "Failed to fetch" Error

If you see "Error: Failed to fetch" in the frontend, follow these steps:

### Step 1: Check if Backend is Running

Make sure the backend server is running:

```bash
cd Backend
dotnet run
```

You should see output like:
```
Building...
info: Microsoft.Hosting.Lifetime[14]
      Now listening on: https://localhost:7235
info: Microsoft.Hosting.Lifetime[14]
      Now listening on: http://localhost:5105
```

### Step 2: Verify the Backend URL

The frontend is configured to connect to: **`https://localhost:7235/api`**

You can test the backend directly:

**Option 1: Using curl**
```bash
curl -k -X 'GET' 'https://localhost:7235/api/Users' -H 'accept: text/plain'
```
(Note: `-k` flag ignores SSL certificate warnings in development)

**Option 2: Open in browser**
- Navigate to: https://localhost:7235/swagger
- You should see the Swagger API documentation
- Test the `/api/Users` endpoint

### Step 3: Check CORS Configuration

The backend CORS is configured to allow:
- `http://localhost:5173` (Vite default)
- `https://localhost:5173` (Vite with HTTPS)

If your frontend runs on a different port, update `Backend/Program.cs`:

```csharp
policy.WithOrigins(
    "http://localhost:YOUR_PORT",
    "https://localhost:YOUR_PORT"
)
```

### Step 4: SSL Certificate Issues

If using HTTPS, you might see SSL certificate warnings. This is normal in development.

**Browser Fix:**
1. Open: https://localhost:7235/swagger
2. Accept the certificate warning
3. Reload your frontend

**Curl Fix:**
Use `-k` flag to ignore SSL warnings:
```bash
curl -k https://localhost:7235/api/Users
```

### Step 5: Check Network Tab

Open browser DevTools (F12) → Network tab:
1. Try creating a user
2. Look for the API request
3. Check the error details:
   - **Status 0**: Backend not running
   - **CORS error**: Check CORS configuration
   - **404**: Wrong endpoint URL
   - **500**: Backend error (check backend logs)

## Common Issues

### Issue: "NET::ERR_CERT_AUTHORITY_INVALID"
**Solution**: Accept the self-signed certificate
- Navigate to https://localhost:7235/swagger in your browser
- Click "Advanced" → "Proceed to localhost"

### Issue: Backend starts on wrong port
**Solution**: Check `Backend/Properties/launchSettings.json`
- Default HTTPS port: 7235
- Default HTTP port: 5105

### Issue: Frontend can't connect
**Check these in order:**
1. Backend is running (`dotnet run`)
2. URL in `frontend/src/api/config.js` matches backend port
3. CORS allows your frontend URL
4. SSL certificate is accepted in browser

## Using HTTP Instead of HTTPS (Alternative)

If you prefer HTTP during development:

**1. Update API config:**
```javascript
// frontend/src/api/config.js
export const API_BASE_URL = 'http://localhost:5105/api';
```

**2. Comment out HTTPS redirect in Backend:**
```csharp
// Backend/Program.cs
// app.UseHttpsRedirection(); // Disable for HTTP
```

**3. Restart backend**

## Environment Variables

You can override the API URL using environment variables:

**Create `.env` file in frontend folder:**
```
VITE_API_BASE_URL=https://localhost:7235/api
```

**Or for production:**
```
VITE_API_BASE_URL=https://api.yourproduction.com/api
```

## Quick Test Script

Save as `test-api.sh`:
```bash
#!/bin/bash
echo "Testing backend API..."
curl -k -X 'GET' 'https://localhost:7235/api/Users' -H 'accept: text/plain'
```

Run:
```bash
chmod +x test-api.sh
./test-api.sh
```

## Still Having Issues?

1. Check backend logs for errors
2. Verify database file exists: `Backend/app.db`
3. Try rebuilding: `dotnet clean && dotnet build`
4. Check firewall settings
5. Restart both backend and frontend

## Helpful Commands

```bash
# Start backend
cd Backend && dotnet run

# Start frontend
cd frontend && npm run dev

# Check backend is responding
curl -k https://localhost:7235/api/Users

# View backend logs
cd Backend && dotnet run --verbosity detailed
```
