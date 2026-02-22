@echo off
echo Starting Digital Guidance System...
echo -----------------------------------
echo 1. Starting Backend Server (Port 5000)...
start "GSystem Backend" cmd /k "cd server && npm run dev"
timeout /t 5
echo 2. Starting Frontend Server (Port 5173)...
start "GSystem Frontend" cmd /k "cd client && npm run dev"
echo -----------------------------------
echo System Started!
echo Please wait for the windows to initialize.
echo Opening Browser...
timeout /t 5
start http://localhost:5173
echo Done.
pause
