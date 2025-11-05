# Retrieve Users Features Guide

## New Features Added

The frontend now includes two dedicated features for retrieving user data:

### 1. Retrieve All Users (Refresh Button)

**Location**: Header area, next to "Add New User" button

**Button**: 🔄 Refresh All Users (Orange button)

**Functionality**:
- Fetches all users from the backend database
- Updates the user list display
- Clears any search results
- Shows loading state during fetch

**Usage**:
```
Click the "🔄 Refresh All Users" button in the header
```

**API Call**:
```bash
GET https://localhost:7235/api/Users
```

**When to Use**:
- After creating/editing/deleting users from another browser
- To refresh the list and see latest data
- To clear search results and return to full list view

---

### 2. Retrieve User by ID (Search Feature)

**Location**: Dedicated search section below the header

**Functionality**:
- Search for a specific user by their ID number
- Displays user in a highlighted card with cyan border
- Shows error message if user not found
- Includes "Clear" button to reset search

**Usage**:
1. Enter a user ID in the search input (e.g., 1, 2, 3)
2. Click "🔍 Search" button
3. View the result (or error message)
4. Click "Clear" to reset the search

**API Call**:
```bash
GET https://localhost:7235/api/Users/{id}
```

**Search Result Display**:
- User card with cyan/light blue background
- Shows all user details (ID, name, email, phone, created date)
- Edit and Delete buttons available
- Highlighted with special styling

**Error Handling**:
- "Please enter a user ID" - if search submitted empty
- "Failed to fetch user: 404 Not Found" - if user doesn't exist
- Other network errors displayed appropriately

---

## UI Layout

```
┌─────────────────────────────────────────────────────┐
│ User Management                                      │
│                    [Add New User] [🔄 Refresh All]  │
├─────────────────────────────────────────────────────┤
│                                                      │
│ ┌─ Search User by ID ───────────────────────────┐   │
│ │                                                │   │
│ │ [Enter ID...] [🔍 Search] [Clear]            │   │
│ │                                                │   │
│ │ Search Result:                                 │   │
│ │ ┌────────────────────────────────────┐        │   │
│ │ │ 🟦 John Doe (highlighted in cyan)  │        │   │
│ │ │    john@example.com                 │        │   │
│ │ │    ID: 1                            │        │   │
│ │ │    [Edit] [Delete]                 │        │   │
│ │ └────────────────────────────────────┘        │   │
│ └────────────────────────────────────────────────┘   │
│                                                      │
│ Users (Total count)                                  │
│ ┌──────┐ ┌──────┐ ┌──────┐                         │
│ │ User │ │ User │ │ User │ ...                      │
│ └──────┘ └──────┘ └──────┘                         │
└─────────────────────────────────────────────────────┘
```

---

## Color Coding

- **Orange Button** (🔄 Refresh): Retrieve all users
- **Cyan Button** (🔍 Search): Search by ID
- **Cyan Border**: Search result card
- **White Cards**: Regular user list
- **Red Messages**: Errors
- **Gray Background**: Page background

---

## Technical Details

### State Management

New state variables added:
```javascript
const [searchId, setSearchId] = useState('');        // Search input value
const [searchedUser, setSearchedUser] = useState(null); // Found user
const [searchError, setSearchError] = useState(null);   // Search errors
```

### API Functions Used

```javascript
// From ../api/userService.js
getAllUsers()       // Fetch all users
getUserById(id)     // Fetch specific user by ID
```

### Functions

```javascript
fetchUsers()        // Retrieve all users from backend
handleSearchById()  // Search for user by ID
clearSearch()       // Clear search results
```

---

## Testing the Features

### Test Retrieve All Users:
1. Start backend: `cd Backend && dotnet run`
2. Start frontend: `cd frontend && npm run dev`
3. Click "🔄 Refresh All Users" button
4. Verify all users are displayed

### Test Retrieve by ID:
1. Note an existing user ID from the list (e.g., 1)
2. Enter the ID in the search box
3. Click "🔍 Search"
4. Verify the user appears in highlighted card
5. Try a non-existent ID (e.g., 9999)
6. Verify error message appears
7. Click "Clear" to reset

---

## Mobile Responsive

Both features are fully responsive:
- Buttons stack vertically on mobile
- Search input takes full width
- Cards display in single column

---

## Example API Responses

### GET All Users:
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

### GET User by ID (id=1):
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

### Error Response (404):
```json
{
  "message": "User with ID 9999 not found"
}
```

---

## Files Modified

1. **frontend/src/components/UserManagement.jsx**
   - Added search functionality
   - Added refresh button
   - Added search result display

2. **frontend/src/components/UserManagement.css**
   - Added styles for search section
   - Added styles for buttons (refresh, search)
   - Added highlighted search result styles
   - Updated mobile responsive styles

---

## Benefits

✅ **Quick Data Refresh**: Reload user list at any time
✅ **Precise Lookup**: Find specific users by ID instantly
✅ **Better UX**: Clear visual feedback for search results
✅ **Error Handling**: Informative messages for issues
✅ **Mobile Friendly**: Works on all screen sizes
✅ **Clean Design**: Follows existing UI patterns
