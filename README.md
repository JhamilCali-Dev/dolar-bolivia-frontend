# Dólar Bolivia - Frontend

Frontend React application for displaying Bolivian dollar exchange rates.

## Features

- **Real-time Data**: Fetches rates from backend API
- **Responsive Design**: Mobile-first, fully responsive layout
- **Modern UI**: Clean, minimal design with Tailwind CSS
- **Auto-refresh**: Automatically updates every 5 minutes
- **Error Handling**: Graceful fallback to mock data if API fails

## Tech Stack

- **React 18** with TypeScript
- **Vite** for fast development and building
- **Tailwind CSS** for styling
- **Lucide React** for icons
- **Axios** for HTTP requests

## Installation

```bash
npm install
```

## Development

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Environment

The frontend expects the backend to be running on `http://localhost:3000`.

## Project Structure

```
src/
├── components/     # React components
├── hooks/         # Custom React hooks
├── types/         # TypeScript type definitions
├── App.tsx        # Main application component
└── main.tsx       # Application entry point
```

## API Integration

The frontend communicates with the backend via:
- `GET http://localhost:3000/api/rates` - Get latest exchange rates

## Styling

Uses Tailwind CSS with a custom color palette:
- Primary: Blue shades for official rates
- Success: Green shades for bank rates
- Orange: For parallel market rates