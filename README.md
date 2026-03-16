# Task Management System

A modern, minimalist task management application for caseworkers built with Node.js, Express, Next.js, PostgreSQL, and Prisma.

## 🎨 Features

- ✨ Clean, minimalist design with subtle colors
- 📊 Summary cards showing key metrics at a glance
- 📋 Paginated table view with sorting capabilities
- 🎯 Status-based task filtering (Pending, In Progress, Completed)
- 📱 Fully mobile responsive (table on desktop, cards on mobile)
- 🎭 Modal popup for quick task creation
- 🎨 Visual status indicators with colored borders
- 🗑️ Inline status updates and task deletion
- 🔍 Sortable columns (Task, Due Date, Created)
- ⚡ Fast and lightweight with no UI framework dependencies

## 📁 Project Structure

- `/backend` - Node.js + Express API with Prisma ORM
- `/frontend` - Next.js application with React and TypeScript

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- PostgreSQL 14+
- npm or yarn

### Backend Setup

```bash
cd backend
npm install

# Setup database
cp .env.example .env
# Update DATABASE_URL in .env with your PostgreSQL credentials

# Create database (see backend/setup-database.md for detailed instructions)
psql -U postgres
CREATE DATABASE taskmanagement;
\q

# Run migrations
npx prisma migrate dev --name init

# Start server
npm run dev
```

Backend runs on `http://localhost:3000`

### Frontend Setup

```bash
cd frontend
npm install

# Start development server
npm run dev
## 🎨 UI Features

### Minimalist Design
- Clean white backgrounds with subtle gray accents
- Single primary blue color (#2563EB) for consistency
- Lucide React icons for modern, clean iconography
- Modern datetime picker and styled dropdowns
- Smooth animations and transitions

### Paginated Table View
- Desktop: Full table with sortable columns
- Mobile: Card-based list view for better UX
- 10 items per page with Previous/Next navigation
- Inline status dropdown for quick updates
- Delete button per row
- Color-coded left border for status indication

### Summary Cards
- 📋 Total Tasks (with ListTodo icon)
- ✅ Completed (with CheckCircle2 icon)
- ⏰ In Progress (with Clock icon)
- ⚠️ Pending (with AlertCircle icon)

### Task Creation Modal
- Popup modal accessible from anywhere
- "Add Task" button in top right corner
- Keyboard shortcuts (Escape to close)
- Backdrop click to close
- Form validation with error messages
- 📊 Total Tasks (blue icon)
- ✅ Completed (green icon)
- ⚡ In Progress (orange icon)
- ⏳ Pending (red icon)

### Frontend
- Next.js 14 (App Router)
- React 18
- TypeScript
- Lucide React (icons)
- Jest + React Testing Library
- Custom CSS with CSS Variables (no UI framework)

### Backend
- Node.js + Express
- TypeScript
- Prisma ORM
- PostgreSQL
- Jest for testing

## 🎯 Development

The application is built with modern best practices:
- TypeScript for type safety across frontend and backend
- MVC architecture (Routes → Controllers → Services)
- Component-based React architecture
- RESTful API design
- Mobile-first responsive design
- Accessibility considerations
- Custom validation middleware
- Comprehensive error handling
- Unit tests for critical functionality

## 📖 Documentation

- [README.md](./README.md) - Project overview and setup (this file)
- [backend/README.md](./backend/README.md) - Backend API documentation
- [backend/setup-database.md](./backend/setup-database.md) - Database setup guide
## 🎯 Development

The application is built with modern best practices:
- TypeScript for type safety
- Component-based architecture
- RESTful API design
- Responsive design patterns
- Accessibility considerations
