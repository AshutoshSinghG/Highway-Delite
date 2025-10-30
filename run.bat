@echo off
REM BookIt Application Startup Script for Windows
REM This script helps you run both backend and frontend simultaneously

echo ==========================================
echo Starting BookIt Application
echo ==========================================

REM Check if .env files exist
if not exist "backend\.env" (
    echo Creating backend\.env file...
    copy backend\.env.example backend\.env
    echo Please update backend\.env with your MongoDB connection string
)

if not exist "frontend\.env" (
    echo Creating frontend\.env file...
    echo VITE_API_URL=http://localhost:5000/api/v1 > frontend\.env
)

REM Check and install backend dependencies
if not exist "backend\node_modules" (
    echo Installing backend dependencies...
    cd backend
    call npm install
    cd ..
)

REM Check and install frontend dependencies
if not exist "frontend\node_modules" (
    echo Installing frontend dependencies...
    cd frontend
    call npm install
    cd ..
)

REM Create logs directory if it doesn't exist
if not exist "logs" mkdir logs

REM Start backend in new window
echo Starting Backend Server...
start "BookIt Backend" cmd /k "cd backend && npm run dev"
timeout /t 3 /nobreak >nul

REM Start frontend in new window
echo Starting Frontend Server...
start "BookIt Frontend" cmd /k "cd frontend && npm run dev"

echo ==========================================
echo ✓ Application is starting!
echo ==========================================
echo Backend: http://localhost:5000
echo Frontend: http://localhost:3000
echo.
echo Close the terminal windows to stop the servers
echo.
pause

