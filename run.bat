@echo off
title Digital Twin WhatsApp Launcher
echo ============================================================
echo          Digital Twin WhatsApp - CRM Launcher
echo ============================================================
echo.

:: Check frontend node_modules
if not exist frontend\node_modules (
    echo [INFO] node_modules not found in frontend. Installing dependencies...
    cd frontend
    call npm install
    cd ..
    if %ERRORLEVEL% neq 0 (
        echo [ERROR] Failed to install frontend dependencies.
        pause
        exit /b %ERRORLEVEL%
    )
) else (
    echo [OK] Frontend dependencies already installed.
)

:: Check backend node_modules
if not exist backend\node_modules (
    echo [INFO] node_modules not found in backend. Installing...
    cd backend
    call npm install
    cd ..
    if %ERRORLEVEL% neq 0 (
        echo [ERROR] Failed to install backend dependencies.
        pause
        exit /b %ERRORLEVEL%
    )
) else (
    echo [OK] Backend dependencies already installed.
)

echo.
echo Starting services...
echo.

:: Start Frontend
echo [1/2] Launching Next.js Frontend...
start "Digital Twin WhatsApp Frontend" cmd /k "cd frontend && npm run dev"

:: Start Backend
echo [2/2] Launching WhatsApp Backend Service...
start "Digital Twin WhatsApp Backend" cmd /k "cd backend && node index.js"

echo.
echo ============================================================
echo Services started!
echo Frontend: http://localhost:3000
echo.
echo Please keep the newly opened terminal windows running.
echo ============================================================
echo.
pause
