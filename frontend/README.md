# Drobb Admin Dashboard

A modern admin dashboard built with Next.js, React, and Tailwind CSS.

## Tech Stack

- **Framework**: Next.js 14
- **UI**: React 18 with Radix UI components
- **Styling**: Tailwind CSS
- **Data Visualization**: Recharts
- **Form Handling**: React Hook Form + Zod
- **TypeScript**: Full type safety

## Features

- Dashboard overview with revenue charts and metrics
- Supplier management
- Order processing and tracking
- Returns & complaints handling
- Payout management
- Responsive design

## Getting Started

1. Install dependencies (note the dependency conflict workaround):

   ```
   npm install --legacy-peer-deps
   ```

   This is required due to a conflict between date-fns v4.1.0 and react-day-picker v8.10.1.

2. Start development server:

   ```
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000)

## Project Structure

- `/app`: Next.js app router files
- `/components`: React components
  - `/ui`: Reusable UI components
- `/lib`: Utilities and helpers
