@echo off
title Digital Twin WhatsApp Launcher
echo ============================================================
echo          Digital Twin WhatsApp - CRM Launcher
echo ============================================================
echo.

:: Check root node_modules
if not exist node_modules (
    echo [INFO] node_modules not found in root. Installing dependencies...
    call npm install
    if %ERRORLEVEL% neq 0 (
        echo [ERROR] Failed to install Next.js dependencies.
        pause
        exit /b %ERRORLEVEL%
    )
) else (
    echo [OK] Next.js dependencies already installed.
)

:: Check whatsapp-service node_modules
if not exist whatsapp-service\node_modules (
    echo [INFO] node_modules not found in whatsapp-service. Installing...
    cd whatsapp-service
    call npm install
    cd ..
    if %ERRORLEVEL% neq 0 (
        echo [ERROR] Failed to install whatsapp-service dependencies.
        pause
        exit /b %ERRORLEVEL%
    )
) else (
    echo [OK] WhatsApp service dependencies already installed.
)

echo.
echo Starting services...
echo.

:: Start Next.js App (Frontend + API Routes)
echo [1/2] Launching Next.js App...
start "Digital Twin WhatsApp App" cmd /k "npm run dev"

:: Start WhatsApp Worker
echo [2/2] Launching WhatsApp Service...
start "Digital Twin WhatsApp Service" cmd /k "cd whatsapp-service && node index.js"

echo.
echo ============================================================
echo Services started!
echo App: http://localhost:3000
echo.
echo Please keep the newly opened terminal windows running.
echo ============================================================
echo.
pause
