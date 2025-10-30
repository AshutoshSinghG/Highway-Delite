#!/bin/bash

# BookIt Application Startup Script
# This script helps you run both backend and frontend simultaneously

echo "=========================================="
echo "Starting BookIt Application"
echo "=========================================="

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to check if port is in use
check_port() {
    if lsof -Pi :$1 -sTCP:LISTEN -t >/dev/null ; then
        return 0
    else
        return 1
    fi
}

# Check if .env files exist
if [ ! -f "backend/.env" ]; then
    echo -e "${BLUE}Creating backend/.env file...${NC}"
    cp backend/.env.example backend/.env
    echo "Please update backend/.env with your MongoDB connection string"
fi

if [ ! -f "frontend/.env" ]; then
    echo -e "${BLUE}Creating frontend/.env file...${NC}"
    echo "VITE_API_URL=http://localhost:5000/api/v1" > frontend/.env
fi

# Check and install backend dependencies
if [ ! -d "backend/node_modules" ]; then
    echo -e "${BLUE}Installing backend dependencies...${NC}"
    cd backend && npm install && cd ..
fi

# Check and install frontend dependencies
if [ ! -d "frontend/node_modules" ]; then
    echo -e "${BLUE}Installing frontend dependencies...${NC}"
    cd frontend && npm install && cd ..
fi

# Check if ports are available
if check_port 5000; then
    echo "Port 5000 (Backend) is already in use"
    echo "Please stop the process using port 5000 or update the port in backend/.env"
    exit 1
fi

if check_port 3000; then
    echo "Port 3000 (Frontend) is already in use"
    echo "Please stop the process using port 3000"
    exit 1
fi

# Start backend in background
echo -e "${GREEN}Starting Backend Server...${NC}"
cd backend && npm run dev > ../logs/backend.log 2>&1 &
BACKEND_PID=$!
cd ..

# Wait for backend to start
sleep 3

# Check if backend started successfully
if ! check_port 5000; then
    echo "Backend failed to start. Check logs/backend.log for details"
    kill $BACKEND_PID 2>/dev/null
    exit 1
fi

echo -e "${GREEN}Backend running on http://localhost:5000${NC}"

# Start frontend
echo -e "${GREEN}Starting Frontend Server...${NC}"
cd frontend && npm run dev &
FRONTEND_PID=$!
cd ..

# Wait for frontend to start
sleep 3

echo -e "${GREEN}Frontend running on http://localhost:3000${NC}"
echo ""
echo "=========================================="
echo -e "${GREEN}✓ Application is running!${NC}"
echo "=========================================="
echo "Backend: http://localhost:5000"
echo "Frontend: http://localhost:3000"
echo ""
echo "Press Ctrl+C to stop all servers"

# Function to cleanup on exit
cleanup() {
    echo ""
    echo "Stopping servers..."
    kill $BACKEND_PID 2>/dev/null
    kill $FRONTEND_PID 2>/dev/null
    echo "Application stopped"
    exit 0
}

# Set trap to cleanup on script exit
trap cleanup INT TERM

# Wait for processes
wait

