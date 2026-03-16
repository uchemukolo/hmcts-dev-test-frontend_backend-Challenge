# Task Management Frontend

Next.js frontend application for the task management system.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Configure environment:
```bash
cp .env.local.example .env.local
# Edit .env.local if your backend runs on a different URL
```

3. Start the development server:
```bash
npm run dev
```

The app will run on `http://localhost:3001`

## Features

- Create new tasks with title, description, status, and due date
- View all tasks in a clean, organized interface
- Update task status with a dropdown selector
- Delete tasks with confirmation
- Real-time updates after any operation
- Responsive design
- Form validation and error handling

## Testing

Run tests:
```bash
npm test
```

Run tests in watch mode:
```bash
npm run test:watch
```

## Tech Stack

- Next.js 14 (App Router)
- React 18
- TypeScript
- Jest + React Testing Library
- CSS Modules

## Project Structure

```
frontend/
├── app/              # Next.js app directory
│   ├── layout.tsx    # Root layout
│   ├── page.tsx      # Home page
│   └── globals.css   # Global styles
├── components/       # React components
│   ├── TaskCard.tsx
│   ├── TaskForm.tsx
│   └── TaskList.tsx
├── lib/             # Utilities
│   └── api.ts       # API client
├── types/           # TypeScript types
│   └── task.ts
└── __tests__/       # Test files
```

## API Integration

The frontend connects to the backend API at `http://localhost:3000` by default. Configure this in `.env.local`:

```
NEXT_PUBLIC_API_URL=http://localhost:3000
```

## Building for Production

```bash
npm run build
npm start
```
