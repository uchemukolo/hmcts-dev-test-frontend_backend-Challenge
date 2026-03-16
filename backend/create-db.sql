-- Quick database setup script
-- Run this with: psql -U postgres -f create-db.sql

-- Create the database
CREATE DATABASE taskmanagement;

-- Connect to the database
\c taskmanagement

-- Verify connection
SELECT current_database();

-- You're ready! Now run: npx prisma migrate dev --name init
