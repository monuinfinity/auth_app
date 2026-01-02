# Wanderon Auth App

## Features

- **User Authentication**: Secure Registration and Login.
- **Protected Routes**: Frontend and Backend route protection.
- **Secure Sessions**: JWT-based authentication stored in `HttpOnly`, `SameSite=Strict` cookies.
- **Modern UI**: Clean, professional "Wanderon" brand aesthetic with a light, friendly theme.
- **Input Validation**: Server-side and client-side validation.
- **Error Handling**: Comprehensive error feedback using `react-toastify`.

## Security

This application implements several security best practices:
- **Password Hashing**: Uses `bcryptjs` with salt rounds.
- **Secure Cookies**: JWTs are never accessible to client-side JavaScript, preventing XSS-based token theft.
- **Security Headers**: Uses `helmet.js` to set various HTTP headers for protection.
- **Input Sanitization**: 
  - `express-mongo-sanitize` to prevent NoSQL injection attacks.
  - `xss-clean` to sanitize user input from malicious HTML/scripts.
- **CORS**: Configured to only allow requests from the trusted frontend origin.

## Tech Stack

### Backend
- **Node.js** & **Express**
- **MongoDB** (via Mongoose)
- **JSON Web Token (JWT)**
- **Authentication**: `bcryptjs`, `cookie-parser`

### Frontend
- **React** (Vite)
- **React Router** for navigation
- **React Hook Form** for form management
- **React Toastify** for notifications
- **Axios** for API requests

## Getting Started

### Prerequisites
- Node.js (v16+)
- MongoDB (local or Atlas)

### Backend Setup
1. Navigate to the `server` directory:
   ```bash
   cd server
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file based on `.env.example`:
   ```bash
   cp .env.example .env
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```

### Frontend Setup
1. Navigate to the `client` directory:
   ```bash
   cd client
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

## Architecture

The project follows a clean MVC-like structure on the backend:
- `controllers/`: Request handling logic.
- `models/`: Database schemas.
- `routes/`: API endpoint definitions.
- `middleware/`: Authentication and security checks.
- `config/`: Configuration files (DB connection, etc.).

On the frontend:
- `components/`: Reusable UI elements and Route Protection.
- `pages/`: Page-level components (Login, Register, Dashboard).
- `context/`: (Optional) State management.
- `src/App.jsx`: Main entry point and routing definition.
