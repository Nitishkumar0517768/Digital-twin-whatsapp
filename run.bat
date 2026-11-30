@echo off
title Sampark Desk Launcher
echo ============================================================
echo               Sampark Desk - WhatsApp CRM Launcher
echo ============================================================
echo.

:: Check root node_modules
if not exist node_modules (
    echo [INFO] node_modules not found in root. Installing dependencies...
    call npm install
    if %ERRORLEVEL% neq 0 (
        echo [ERROR] Failed to install frontend dependencies.
        pause
        exit /b %ERRORLEVEL%
    )
) else (
    echo [OK] Frontend dependencies already installed.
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

:: Start Frontend
echo [1/2] Launching Next.js Frontend...
start "Sampark Desk Frontend" cmd /k "npm run dev"

:: Start Backend
echo [2/2] Launching WhatsApp Service...
start "Sampark Desk WhatsApp Service" cmd /k "cd whatsapp-service && node index.js"

echo.
echo ============================================================
echo Services started! 
echo Frontend: http://localhost:3000
echo.
echo Please keep the newly opened terminal windows running.
echo ============================================================
echo.
pause
