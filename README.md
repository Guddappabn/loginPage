# Full-Stack Login Application

A simple login application built with React (frontend) and Node.js/Express (backend).

## Features

- Login page with username and password fields
- Backend API endpoint for credential validation
- Navigation to Welcome page on successful login
- Error message display for incorrect credentials
- Remember username functionality using localStorage
- Modern, responsive UI design

## Technologies Used

### Frontend
- React (functional components with hooks)
- React Router for navigation
- Axios for API requests
- CSS-in-JS for styling

### Backend
- Node.js
- Express.js
- CORS for cross-origin requests
- Body-parser for request parsing

## Project Structure

```
login-app/
├── backend/
│   ├── node_modules/
│   ├── package.json
│   ├── package-lock.json
│   └── server.js
├── frontend/
│   ├── node_modules/
│   ├── public/
│   ├── src/
│   │   ├── App.js
│   │   ├── Login.js
│   │   ├── Welcome.js
│   │   ├── index.js
│   │   └── ...
│   ├── package.json
│   └── package-lock.json
└── README.md
```

## Installation and Setup

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install express cors body-parser
   ```

3. Start the backend server:
   ```bash
   node server.js
   ```

   The server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install axios react-router-dom
   ```

3. Start the React development server:
   ```bash
   npm start
   ```

   The application will run on `http://localhost:3000`

## Usage

1. Make sure both backend and frontend servers are running
2. Open your browser and navigate to `http://localhost:3000`
3. Enter credentials:
   - **Username**: `admin`
   - **Password**: `admin`
4. Click "Login" to access the welcome page
5. Try incorrect credentials to see error handling

## API Endpoints

### POST /login

Validates user credentials.

**Request Body:**
```json
{
  "username": "admin",
  "password": "admin"
}
```

**Responses:**
- **200 OK**: Login successful
  ```json
  {
    "message": "Login successful",
    "username": "admin"
  }
  ```
- **401 Unauthorized**: Invalid credentials
  ```json
  {
    "message": "Invalid credentials"
  }
  ```

## Features Implemented

✅ Functional components with React Hooks  
✅ API integration with proper error handling  
✅ Routing between Login and Welcome pages  
✅ Remember username functionality  
✅ Proper HTTP status codes  
✅ Modern UI design with responsive layout  
✅ Form validation  
✅ Logout functionality  

## Testing

The application can be tested by:

1. **Successful Login Test:**
   - Enter `admin` for both username and password
   - Verify redirection to welcome page
   - Check that username is remembered

2. **Failed Login Test:**
   - Enter incorrect credentials
   - Verify error message display
   - Ensure no redirection occurs

3. **Remember Username Test:**
   - Login successfully
   - Logout and return to login page
   - Verify username field is pre-filled
