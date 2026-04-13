#!/bin/bash
cd /home/virtualhacker/Digital/login-checker/backend/vulnerable
node server.js > /tmp/vuln2.log 2>&1 &
VULN_PID=$!
cd /home/virtualhacker/Digital/login-checker/backend/secure
node server.js > /tmp/secure2.log 2>&1 &
SECURE_PID=$!
sleep 2
printf 'TEST vulnerable admin login wrong password:\n'
curl -s -X POST http://localhost:3001/login/admin -H 'Content-Type: application/json' -d '{"username":"admin","password":"wrong"}'
echo
printf '\nTEST vulnerable admin login correct password:\n'
curl -s -X POST http://localhost:3001/login/admin -H 'Content-Type: application/json' -d '{"username":"admin","password":"admin123"}'
echo
printf '\nTEST vulnerable staff login wrong password:\n'
curl -s -X POST http://localhost:3001/login/staff -H 'Content-Type: application/json' -d '{"username":"staff1","password":"wrong"}'
echo
printf '\nTEST vulnerable staff login correct password:\n'
curl -s -X POST http://localhost:3001/login/staff -H 'Content-Type: application/json' -d '{"username":"staff1","password":"staff123"}'
echo
printf '\nTEST secure admin login wrong password:\n'
curl -s -X POST http://localhost:3002/login/admin -H 'Content-Type: application/json' -d '{"username":"admin","password":"wrong"}'
echo
printf '\nTEST secure admin login correct password:\n'
curl -s -X POST http://localhost:3002/login/admin -H 'Content-Type: application/json' -d '{"username":"admin","password":"admin123"}'
echo
printf '\nTEST secure staff login wrong password:\n'
curl -s -X POST http://localhost:3002/login/staff -H 'Content-Type: application/json' -d '{"username":"staff1","password":"wrong"}'
echo
printf '\nTEST secure staff login correct password:\n'
curl -s -X POST http://localhost:3002/login/staff -H 'Content-Type: application/json' -d '{"username":"staff1","password":"staff123"}'
echo
kill $VULN_PID $SECURE_PID 2>/dev/null || true
