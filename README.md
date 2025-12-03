# Infinity Info Logger

A modern web application built with React, TypeScript, and Vite, featuring a backend server powered by Hono.

## Tech Stack

- **Frontend:** React, TypeScript, Vite, Tailwind CSS, Radix UI
- **Backend:** Hono (running on Bun/Node)
- **Database:** SQLite (local)
- **State Management:** TanStack Query

## Getting Started

### Prerequisites

- Node.js or Bun installed on your machine.

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd infinity-info-logger
   ```

2. Install dependencies:
   ```bash
   npm install
   # or
   bun install
   ```

3. Environment Setup:
   - Copy `.env.example` to `.env`:
     ```bash
     cp .env.example .env
     ```
   - Update `.env` with your API keys and configuration.

### Running the Application

1. Start the development server:
   ```bash
   npm run dev
   ```

2. Start the backend server:
   ```bash
   npm run server
   ```

## Scripts

- `dev`: Start the frontend development server.
- `build`: Build the frontend for production.
- `server`: Start the backend server.
- `lint`: Run ESLint.

## License

[MIT](LICENSE)
