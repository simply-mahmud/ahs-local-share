@echo off
title Ashrafpur High School - Initial Setup
color 0A
cls

echo ======================================================
echo   Ashrafpur High School - Local Share Setup
echo ======================================================
echo.
echo Step 1: Installing dependencies for root, server, & client...
echo.

call npm install
call npm --prefix server install
call npm --prefix client install

echo.
echo Step 2: Building production frontend bundle...
echo.

call npm --prefix client run build

echo.
echo ======================================================
echo   SUCCESS! Setup is complete.
echo   You can now launch the app by running "Start Server.bat"
echo ======================================================
echo.
pause
