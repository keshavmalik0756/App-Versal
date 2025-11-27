# Employee Dashboard

A responsive React dashboard application built with TypeScript, Tailwind CSS, and Vite. This project features a comprehensive employee management dashboard with various data visualization components.

## Features

- **Responsive Design**: Fully responsive layout that works on mobile, tablet, and desktop devices
- **Interactive Dashboard**: Modern UI with a sidebar navigation and header
- **Data Visualization**: Charts and graphs for employee data
- **Employee Statistics**: Detailed metrics on attendance, availability, and hiring
- **Modern UI Components**: Cards, charts, and interactive elements

## Tech Stack

- **React** - JavaScript library for building user interfaces
- **TypeScript** - Typed superset of JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **Vite** - Fast build tool and development server
- **Lucide React** - Beautiful SVG icons
- **Supabase** - Backend-as-a-Service for data storage

## Project Structure

```
src/
├── components/
│   ├── Dashboard.tsx          # Main dashboard layout
│   ├── Sidebar.tsx            # Navigation sidebar
│   ├── Header.tsx             # Top navigation bar
│   ├── StatsCards.tsx         # Statistics cards
│   ├── EmployeesChart.tsx     # Employee data visualization
│   ├── EmployeeAvailabilitySection.tsx  # Employee availability metrics
│   └── UpcomingInterviews.tsx # Interview scheduling component
├── App.tsx                   # Main application component
├── main.tsx                  # Entry point
└── index.css                 # Global styles
```

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
```

2. Navigate to the project directory:
```bash
cd project
```

3. Install dependencies:
```bash
npm install
```

### Development

To start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173` (or the next available port).

### Building for Production

To create a production build:

```bash
npm run build
```

### Previewing Production Build

To preview the production build locally:

```bash
npm run preview
```

## Available Scripts

- `npm run dev` - Starts the development server
- `npm run build` - Builds the application for production
- `npm run preview` - Previews the production build
- `npm run lint` - Runs ESLint
- `npm run typecheck` - Runs TypeScript type checking

## Components Overview

### Dashboard
The main layout component that orchestrates all other components. Features a responsive sidebar and header.

### Sidebar
Navigation component with collapsible menu items. Fully responsive with mobile-friendly design.

### Header
Top navigation bar with search functionality and user profile.

### StatsCards
Display key metrics in visually appealing cards with icons and trends.

### EmployeesChart
Interactive chart showing employee data over time.

### EmployeeAvailabilitySection
Comprehensive view of employee availability with gender distribution and attendance metrics.

### UpcomingInterviews
List of scheduled interviews with candidate information.

## Responsive Design

The application is fully responsive and adapts to different screen sizes:
- Mobile: Single column layout with collapsible sidebar
- Tablet: Flexible grid layouts
- Desktop: Multi-column layouts with expanded sidebar

## Customization

### Styling
The application uses Tailwind CSS for styling. You can customize the theme by modifying the `tailwind.config.js` file.

### Icons
Icons are provided by Lucide React. You can replace or add new icons by importing from the library.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Commit your changes
5. Push to the branch
6. Create a pull request

## License

This project is licensed under the MIT License.

## Acknowledgements

- [React](https://reactjs.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Vite](https://vitejs.dev/)
- [Lucide Icons](https://lucide.dev/)
- [Supabase](https://supabase.io/)