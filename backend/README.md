# Task Management API

Node.js + Express backend API for task management system with Prisma ORM and PostgreSQL.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Configure database:
```bash
cp .env.example .env
# Edit .env with your PostgreSQL credentials
```

3. Run migrations:
```bash
npx prisma migrate dev --name init
```

4. Start the server:
```bash
# Development
npm run dev

# Production
npm run build
npm start
```

## API Endpoints

### Create Task
```
POST /tasks
Content-Type: application/json

{
  "title": "Complete report",
  "description": "Finish quarterly report",
  "status": "pending",
  "dueDate": "2024-12-31T23:59:59Z"
}
```

### Get All Tasks
```
GET /tasks
```

### Get Task by ID
```
GET /tasks/:id
```

### Update Task
```
PATCH /tasks/:id
Content-Type: application/json

{
  "status": "completed"
}
```

### Delete Task
```
DELETE /tasks/:id
```

## Task Properties

- `id` (string, UUID) - Auto-generated
- `title` (string, required) - Task title
- `description` (string, optional) - Task description
- `status` (string, default: "pending") - Task status
- `dueDate` (datetime, required) - Task due date
- `createdAt` (datetime) - Auto-generated
- `updatedAt` (datetime) - Auto-updated

## Validation

- Title is required and must be a non-empty string
- Due date is required and must be a valid ISO 8601 date string
- Description and status are optional

## Error Handling

- 400 Bad Request - Invalid input data
- 404 Not Found - Task not found
- 500 Internal Server Error - Server error

## Testing

```bash
npm test
```

## Tech Stack

- Node.js + Express
- TypeScript
- Prisma ORM
- PostgreSQL
- Jest for testing

## Database Schema

See `prisma/schema.prisma` for the database schema.
