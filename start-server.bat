@echo off
echo ========================================
echo   LOCATION TRACKER SERVER
echo ========================================
echo.
echo Starting server on port 3000...
echo.
echo Local URL: http://localhost:3000
echo Network URL: http://192.168.100.211:3000
echo.
echo For worldwide access, use ngrok!
echo See NGROK-SETUP.md for instructions
echo.
echo Press Ctrl+C to stop the server
echo ========================================
echo.

cd /d "%~dp0"
node server.js

pause
