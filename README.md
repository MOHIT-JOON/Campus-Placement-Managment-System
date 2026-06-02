# Placement Management System

A centralized web-based platform for campus placement activities.

## Features
- **Student**: Apply for jobs, view dashboard.
- **Recruiter**: Post jobs, view applicants.
- **Admin**: System overview.

## Tech Stack
- **Frontend**: React, Tailwind CSS v4, Vite
- **Backend**: Node.js, Express, Sequelize (SQLite)

## Setup & Run
1. **Install Dependencies**:
   ```bash
   npm run install-all
   ```
   (Or run `npm install` in root, server, and client folders manually)

2. **Start the Application**:
   ```bash
   npm start
   ```
   This command runs both the backend server and frontend client concurrently.
   - **Frontend**: http://localhost:5173
   - **Backend**: http://localhost:5000

## Project Structure
- `client/`: React frontend
- `server/`: Node.js backend
- `package.json`: Root configuration to manage both parts

## Usage
- Register a new account as Student or Recruiter.
- Login to access the dashboard.
