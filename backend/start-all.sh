#!/bin/bash
BACKEND_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

echo "Starting Vulnerable Backend (port 3001)..."
cd "$BACKEND_DIR/vulnerable" && npm start &
VULN_PID=$!

sleep 1

echo "Starting Secure Backend (port 3002)..."
cd "$BACKEND_DIR/secure" && npm start &
SECURE_PID=$!

echo ""
echo "Both backends started!"
echo "  Vulnerable: http://localhost:3001 (PID: $VULN_PID)"
echo "  Secure: http://localhost:3002 (PID: $SECURE_PID)"
echo ""
echo "Press Ctrl+C to stop all services"
echo ""

wait $VULN_PID $SECURE_PID
