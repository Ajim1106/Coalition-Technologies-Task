# Patient Dashboard - Coalition Technologies FED Skills Test

## Project Overview
This is a React.js application that displays patient health information from the Coalition Technologies Patient Data API. The application focuses on displaying Jessica Taylor's patient information, including personal details, blood pressure trends, lab results, and diagnostic history.

## Features
- **Patient Information Display**: Shows comprehensive patient details including name, age, contact information, and emergency contact
- **Blood Pressure Chart**: Interactive chart displaying blood pressure trends over years using Chart.js
- **Lab Results**: Table displaying patient lab test results
- **Diagnostic History**: List of patient diagnostic records with dates and statuses
- **Secure API Integration**: Implements proper Basic Authentication without hardcoding credentials
- **Responsive Design**: Fully responsive layout that works on desktop and mobile devices

## Technology Stack
- **React 18** with TypeScript
- **Vite** - Fast build tool and dev server
- **Chart.js & react-chartjs-2** - For blood pressure visualization
- **Axios** - HTTP client for API calls
- **CSS3** - Modern styling with responsive design

## Installation

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Setup Instructions

1. **Install Dependencies**
   
pm install

2. **Development Server**
   
pm run dev
   The application will be available at http://localhost:5174/

3. **Production Build**
   
pm run build

## Project Structure

src/
- components/ - All React components
- services/ - API integration layer
- styles/ - Component styles (not minified)
- types/ - TypeScript type definitions

## Key Features

- Secure API authentication without hardcoding credentials
- Blood pressure visualization with Chart.js
- Responsive design
- TypeScript type safety
- Professional code organization

## Running the Application

1. npm install
2. npm run dev
3. Open http://localhost:5174/

## Building for Production

npm run build

This creates a dist/ folder with all compiled files.

## Notes

- All source files are included (not minified)
- Focuses only on Jessica Taylor's data as per requirements
- Uses best practices for secure API authentication
- Implements professional React architecture
- Fully typed with TypeScript for code quality
