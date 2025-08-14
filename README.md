# Purchase Orders & Job Work Management App

A React TypeScript application for managing purchase orders and job work entries.

## Features

- **Purchase Orders Management**: View, search, filter, and edit purchase orders
- **Job Work Entry**: Create and manage job work entries (IN/OUT)
- **Responsive Design**: Built with Tailwind CSS for mobile and desktop
- **Real-time Editing**: Inline editing for ETA and Priority fields
- **Pagination**: Efficient data display with pagination
- **Search & Filtering**: Advanced search and priority filtering

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

## Project Structure

```
├── src/
│   ├── App.tsx          # Main application component
│   └── main.tsx         # Application entry point
├── index.html           # HTML template
├── package.json         # Dependencies and scripts
├── vite.config.ts       # Vite configuration
├── tsconfig.json        # TypeScript configuration
└── README.md            # This file
```

## Technologies Used

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling (via CDN)
- **Vite** - Build tool and dev server

## Usage

### Purchase Orders Tab
- View all purchase orders in a table format
- Search by buyer name
- Filter by priority (High, Medium, Low)
- Edit ETA and Priority inline by clicking on the values
- Navigate through pages using pagination

### Job Work Entry Tab
- Create new job work entries
- Select type (IN/OUT)
- Fill in required fields (Party, Date, Lot No, Quantity)
- Add optional remarks
- Form validation with error messages

## Development

The app uses mock API functions to simulate backend operations. In a real application, these would be replaced with actual API calls.
