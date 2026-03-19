@echo off
REM CLIENT-LEAD-MANAGEMENT - Windows Setup Script
REM This script automates the initial setup for Windows users

echo.
echo ========================================
echo CLIENT-LEAD-MANAGEMENT - Windows Setup
echo ========================================
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Node.js is not installed!
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

echo ✓ Node.js detected
node --version

REM Check if npm is installed
npm --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: npm is not installed!
    pause
    exit /b 1
)

echo ✓ npm detected
npm --version
echo.

REM Setup Backend
echo ========================================
echo Setting up Backend...
echo ========================================
cd backend

if exist node_modules (
    echo ✓ Backend dependencies already installed
) else (
    echo Installing backend dependencies...
    call npm install
    if errorlevel 1 (
        echo ERROR: Failed to install backend dependencies
        pause
        exit /b 1
    )
    echo ✓ Backend dependencies installed
)

if exist .env (
    echo ✓ Backend .env already exists
) else (
    echo Creating backend .env file...
    copy .env.example .env
    echo ✓ Backend .env created - Please edit with your MongoDB URI
)

cd ..
echo.

REM Setup Frontend
echo ========================================
echo Setting up Frontend...
echo ========================================
cd frontend

if exist node_modules (
    echo ✓ Frontend dependencies already installed
) else (
    echo Installing frontend dependencies...
    call npm install
    if errorlevel 1 (
        echo ERROR: Failed to install frontend dependencies
        pause
        exit /b 1
    )
    echo ✓ Frontend dependencies installed
)

if exist .env (
    echo ✓ Frontend .env already exists
) else (
    echo Creating frontend .env file...
    copy .env.example .env
    echo ✓ Frontend .env created
)

cd ..
echo.

REM Summary
echo ========================================
echo Setup Complete!
echo ========================================
echo.
echo Next Steps:
echo 1. Edit backend/.env with your MongoDB URI
echo 2. Open two terminal windows:
echo.
echo    Terminal 1 - Backend:
echo    cd backend
echo    npm run dev
echo.
echo    Terminal 2 - Frontend:
echo    cd frontend
echo    npm start
echo.
echo 3. Open http://localhost:3000 in your browser
echo 4. Register and start adding leads!
echo.
echo For more help, see QUICKSTART.md and README.md
echo.
pause
