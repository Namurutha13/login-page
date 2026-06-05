Full-Stack Auth App
A complete authentication system built with Angular and Node.js, featuring JWT-based login, signup, protected routes, and automatic token refresh — the foundation for any secure web application.

Features
User Signup & Login with bcrypt password hashing
JWT Authentication — short-lived access tokens (5 min) + refresh tokens (10 min)
Auto Token Refresh — seamlessly renews expired access tokens in the background
Route Guards — Angular authGuard protects the dashboard from unauthenticated access
Secure Logout — invalidates the refresh token on the server
Error Handling — dedicated error page + wildcard route fallback
Angular Material UI components

Tech Stack
LayerTechnologyFrontendAngular 21, Angular MaterialBackendNode.js, Express 5DatabaseMySQL 2AuthJWT (jsonwebtoken), bcryptjsHTTPAngular HttpClient
Project Structure
login-page/
├── frontend/               # Angular app
│   └── src/app/
│       ├── login/          # Login component
│       ├── signup/         # Signup component
│       ├── dashboard/      # Protected dashboard
│       ├── error/          # 404 / error page
│       ├── services/
│       │   └── auth.service.ts   # API calls + token management
│       ├── auth.guard.ts   # Route protection
│       └── app.routes.ts   # Application routing
└── backend/
    ├── server.js           # Express API server
    └── db.js               # MySQL connection
Getting Started
Prerequisites

Node.js (v18+)
MySQL server running locally
Angular CLI

bashnpm install -g @angular/cli
Database Setup
sqlCREATE DATABASE auth_db;
USE auth_db;

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL
);
Backend Setup
bashcd backend
npm install
Update db.js with your MySQL credentials:
jsconst db = mysql.createConnection({
  host: 'localhost',
  user: 'your_user',
  password: 'your_password',
  database: 'auth_db'
});
bashnode server.js
# Server running on http://localhost:3000
Frontend Setup
bashcd frontend
npm install
ng serve
# App running on http://localhost:4200
API Endpoints
MethodEndpointDescriptionPOST/signupRegister a new userPOST/loginLogin and receive tokensPOST/refresh-tokenExchange refresh token for new access tokenPOST/logoutInvalidate refresh tokenGET/dashboardProtected route (requires Bearer token)
Auth Flow
Login → Access Token (5 min) + Refresh Token (10 min)
         ↓ token expires
         → POST /refresh-token → new Access Token
         ↓ logout
         → Refresh token removed from server + localStorage cleared
Security Note
The JWT secrets in server.js (ACCESS_SECRET_KEY, REFRESH_SECRET_KEY) are hardcoded for development. Before deploying to production, move them to environment variables:
bashACCESS_SECRET=your_strong_secret
REFRESH_SECRET=your_other_strong_secret
