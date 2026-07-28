@echo off
title Stop Ashrafpur High School Local Share
color 0C
cls

echo ==========================================
echo  Stopping Local Share Server...
echo ==========================================
echo.

:: Find and kill process listening on port 3000
for /f "tokens=5" %%a in ('netstat -aon ^| findstr :3000 ^| findstr LISTENING') do (
    taskkill /F /PID %%a >nul 2>&1
)

echo Server stopped successfully.
echo.
pause
