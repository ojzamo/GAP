# C# + React Boilerplate

A modern full-stack application boilerplate with:
- **Backend**: C# .NET 9 Web API
- **Frontend**: React + Vite

## Project Structure

```
my-app/
├── Backend/           # C# .NET Web API
│   ├── Program.cs     # Main API configuration
│   └── Backend.csproj # Project file
├── frontend/          # React + Vite application
│   ├── src/
│   │   ├── App.jsx    # Main React component
│   │   └── ...
│   └── package.json
└── README.md
```

## Prerequisites

- [.NET 9 SDK](https://dotnet.microsoft.com/download)
- [Node.js](https://nodejs.org/) (v22 or higher)
- npm or yarn

## Getting Started

### Backend Setup

1. Navigate to the Backend directory:
```bash
cd Backend
```

2. Run the API:
```bash
dotnet run
```

The API will start on `http://localhost:5000` and `https://localhost:5001`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The React app will start on `http://localhost:5173`

## Features

### Backend
- ASP.NET Core Web API with minimal APIs
- CORS configured for React frontend
- Sample Weather Forecast endpoint
- OpenAPI/Swagger support in development mode

### Frontend
- React 18 with Vite for fast development
- Hot Module Replacement (HMR)
- Example API integration with fetch
- Error handling and loading states

## API Endpoints

### GET /weatherforecast
Returns a 5-day weather forecast with random data.

**Response:**
```json
[
  {
    "date": "2024-11-05",
    "temperatureC": 25,
    "temperatureF": 77,
    "summary": "Warm"
  }
]
```

## Development

### Backend
- API runs on port 5000 (HTTP) and 5001 (HTTPS)
- CORS is configured to allow requests from `http://localhost:5173`
- Modify [Program.cs](Backend/Program.cs) to add new endpoints

### Frontend
- React app runs on port 5173
- API calls are made to `http://localhost:5000`
- Modify [App.jsx](frontend/src/App.jsx) to customize the UI

## Building for Production

### Backend
```bash
cd Backend
dotnet publish -c Release
```

### Frontend
```bash
cd frontend
npm run build
```

The production build will be in the `frontend/dist` directory.

## Next Steps

- Add authentication (JWT, OAuth, etc.)
- Set up a database (Entity Framework Core)
- Add more API endpoints
- Implement routing in React (React Router)
- Add state management (Redux, Zustand, etc.)
- Add styling (Tailwind CSS, Material-UI, etc.)
- Set up Docker containers
- Add tests (xUnit for backend, Jest/Vitest for frontend)

## License

MIT
