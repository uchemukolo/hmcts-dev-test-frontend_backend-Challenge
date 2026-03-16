# Database Setup Guide

## Option 1: Using PostgreSQL CLI (psql)

### Step 1: Connect to PostgreSQL
```bash
# Connect as postgres superuser
psql -U postgres

# Or on macOS with Homebrew:
psql postgres
```

### Step 2: Create Database and User
```sql
-- Create the database
CREATE DATABASE taskmanagement;

-- Create a user (if you want a dedicated user)
CREATE USER taskuser WITH PASSWORD 'yourpassword';

-- Grant privileges
GRANT ALL PRIVILEGES ON DATABASE taskmanagement TO taskuser;

-- Connect to the database
\c taskmanagement

-- Grant schema privileges (PostgreSQL 15+)
GRANT ALL ON SCHEMA public TO taskuser;
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO taskuser;
GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO taskuser;

-- Exit psql
\q
```

### Step 3: Update .env file
```bash
# If using postgres user:
DATABASE_URL="postgresql://postgres:yourpassword@localhost:5432/taskmanagement?schema=public"
```

## Option 2: Quick Setup (Using postgres user)

If you just want to get started quickly:

```bash
# Connect to PostgreSQL
psql -U postgres

# Create database
CREATE DATABASE taskmanagement;

# Exit
\q
```

Then update your `.env`:
```
DATABASE_URL="postgresql://postgres:yourpostgrespassword@localhost:5432/taskmanagement?schema=public"
```

## Option 3: Using GUI Tools

### pgAdmin
1. Right-click on "Databases" → Create → Database
2. Name: `taskmanagement`
3. Owner: `postgres` (or your user)
4. Save

### TablePlus / Postico
1. Connect to your PostgreSQL server
2. Create new database named `taskmanagement`


## After Database Setup

Run Prisma migrations:
```bash
cd backend
npx prisma migrate dev --name init
```

This will create all the necessary tables based on your schema.

## Verify Connection

Test your connection:
```bash
cd backend
npx prisma db push
```

If successful, you should see: "Your database is now in sync with your schema."
