@echo off
echo ========================================
echo   Inventory Management System Startup
echo ========================================
echo.

echo Checking MongoDB status...
sc query MongoDB | find "RUNNING" >nul
if %errorlevel% equ 0 (
    echo ✓ MongoDB is already running
) else (
    echo × MongoDB is not running
    echo.
    echo Please start MongoDB first using one of these methods:
    echo.
    echo 1. Run as Administrator: net start MongoDB
    echo 2. Or see START_MONGODB.md for other options
    echo.
    pause
    exit /b 1
)

echo.
echo Starting backend server...
echo Server will be available at: http://localhost:5000
echo.
echo Press Ctrl+C to stop the server
echo.

npm run dev
