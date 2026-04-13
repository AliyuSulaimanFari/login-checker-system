#!/bin/bash

echo "====================================="
echo "Login Checker System - Complete Startup"
echo "====================================="
echo ""

# Colors for output
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${YELLOW}Starting Backend Servers...${NC}"

# Start vulnerable backend
cd backend/vulnerable
node server.js &
VULN_PID=$!
echo -e "${GREEN}✓ Vulnerable server started (PID: $VULN_PID) on port 3001${NC}"

# Start secure backend
cd ../secure
node server.js &
SECURE_PID=$!
echo -e "${GREEN}✓ Secure server started (PID: $SECURE_PID) on port 3002${NC}"

cd ../..

echo -e "${YELLOW}Starting Frontend...${NC}"
cd frontend
npm start &
FRONTEND_PID=$!
echo -e "${GREEN}✓ Frontend started (PID: $FRONTEND_PID)${NC}"

echo ""
echo "====================================="
echo "All services started successfully!"
echo "====================================="
echo ""
echo "Access the application at: http://localhost:3000"
echo ""
echo "Backend Servers:"
echo "  - Vulnerable: http://localhost:3001"
echo "  - Secure: http://localhost:3002"
echo ""
echo "Press Ctrl+C to stop all services"
echo ""

# Wait for all background processes
wait $VULN_PID $SECURE_PID $FRONTEND_PID