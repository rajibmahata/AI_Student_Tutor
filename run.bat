@echo off
title AI Student Tutor — Local Server
color 0A
setlocal enabledelayedexpansion

:: =====================================================
:: AI Student Tutor — Run All Services Locally
:: =====================================================

set ROOT=%~dp0
set API_PORT=5000
set AI_PORT_START=8001
set ENV_DEVELOPMENT=Development

:: ----- Check for flags -----
if "%1"=="--help"   goto HELP
if "%1"=="-h"       goto HELP
if "%1"=="--all"    goto START_ALL_SILENT
if "%1"=="--api"    goto START_API_SILENT
if "%1"=="--ai"     goto START_AI_SILENT
if "%1"=="--fe"     goto START_FE_SILENT
if "%1"=="--test"   goto TEST_SILENT
if "%1"=="--stop"   goto STOP_ALL

:: ===== MENU =====
:MENU
cls
echo ================================================
echo   AI Student Tutor — Local Server
echo ================================================
echo.
echo   API:      http://localhost:%API_PORT%        (swagger, auth)
echo   AI:       ports %AI_PORT_START%-%AI_PORT_START%3              (4 microservices)
echo   Frontend: http://localhost:19006 (web)     (Expo)
echo   DB:       RAJIB\SQLEXPRESS               (Windows Auth)
echo.
echo   1. Start ALL services
echo   2. Start .NET API only
echo   3. Start AI services only
echo   4. Start Frontend only
echo   5. Stop all services
echo   6. Test endpoints
echo   7. Open API in browser
echo   8. Open Swagger UI
echo   0. Exit
echo.
set /p choice="Select [1-8,0]: "

if "%choice%"=="1" call :START_API && call :START_AI && call :START_FRONTEND && goto MENU
if "%choice%"=="2" call :START_API && goto MENU
if "%choice%"=="3" call :START_AI && goto MENU
if "%choice%"=="4" call :START_FRONTEND && goto MENU
if "%choice%"=="5" goto STOP_ALL
if "%choice%"=="6" call :TEST_ENDPOINTS && goto MENU
if "%choice%"=="7" (start http://localhost:%API_PORT% && goto MENU)
if "%choice%"=="8" (start http://localhost:%API_PORT%/swagger && goto MENU)
if "%choice%"=="0" goto END
goto MENU

:: ===== SILENT MODES =====
:START_ALL_SILENT
call :START_API
call :START_AI
call :START_FRONTEND
exit /b
:START_API_SILENT
call :START_API
exit /b
:START_AI_SILENT
call :START_AI
exit /b
:START_FE_SILENT
call :START_FRONTEND
exit /b
:TEST_SILENT
call :TEST_ENDPOINTS
exit /b

:: =====================================================
:: START .NET API
:: =====================================================
:START_API
echo.
echo [1/3] Starting .NET API on port %API_PORT%...

:: Check .NET SDK
where dotnet >nul 2>&1
if errorlevel 1 (
    echo   [ERROR] .NET 8 SDK not found. Install: https://dotnet.microsoft.com/download
    pause
    exit /b
)

:: Set env vars
set ASPNETCORE_ENVIRONMENT=%ENV_DEVELOPMENT%
set ASPNETCORE_URLS=http://0.0.0.0:%API_PORT%
set DOTNET_SYSTEM_GLOBALIZATION_INVARIANT=1

:: Start API
cd /d "%ROOT%src\Api"
start "AI Tutor — API" cmd /c "set ASPNETCORE_ENVIRONMENT=%ENV_DEVELOPMENT% && set ASPNETCORE_URLS=http://0.0.0.0:%API_PORT% && set DOTNET_SYSTEM_GLOBALIZATION_INVARIANT=1 && dotnet run"
echo   Starting... (waiting 10s)
timeout /t 10 /nobreak >nul

:: Verify
curl -s http://localhost:%API_PORT%/ >nul 2>&1
if errorlevel 1 (
    echo   [WAIT] API may still be starting. Check http://localhost:%API_PORT%
) else (
    echo   [OK] API is running — http://localhost:%API_PORT%
)
exit /b

:: =====================================================
:: START AI SERVICES
:: =====================================================
:START_AI
echo.
echo [2/3] Starting Python AI services...

:: Check Python
where python >nul 2>&1
if errorlevel 1 (
    echo   [SKIP] Python not found. Install Python 3.11+ then: pip install -r ai-services\requirements.txt
    pause
    exit /b
)

:: Check fastapi
python -c "import fastapi" >nul 2>&1
if errorlevel 1 (
    echo   Installing Python dependencies (fastapi, uvicorn)...
    pip install fastapi uvicorn pydantic -q 2>&1
    if errorlevel 1 echo   [WARN] pip install failed. Run manually: pip install fastapi uvicorn
)

set /a P2=%AI_PORT_START%+1
set /a P3=%AI_PORT_START%+2
set /a P4=%AI_PORT_START%+3

echo   Content Pipeline    (port %AI_PORT_START%)...
start "AI — Content Pipeline"    cmd /c "cd /d %ROOT%ai-services\content-pipeline  && uvicorn api.main:app --host 0.0.0.0 --port %AI_PORT_START%"
timeout /t 3 /nobreak >nul

echo   Assessment AI       (port %P2%)...
start "AI — Assessment"         cmd /c "cd /d %ROOT%ai-services\assessment-ai   && uvicorn api.main:app --host 0.0.0.0 --port %P2%"
timeout /t 3 /nobreak >nul

echo   Voice Tutor Agent   (port %P3%)...
start "AI — Voice Tutor"       cmd /c "cd /d %ROOT%ai-services\tutor-agent      && uvicorn api.main:app --host 0.0.0.0 --port %P3%"
timeout /t 3 /nobreak >nul

echo   Video Service       (port %P4%)...
start "AI — Video Service"     cmd /c "cd /d %ROOT%ai-services\video-service     && uvicorn api.main:app --host 0.0.0.0 --port %P4%"
timeout /t 3 /nobreak >nul

echo   [OK] AI services started (ports %AI_PORT_START%-%P4%)
exit /b

:: =====================================================
:: START FRONTEND
:: =====================================================
:START_FRONTEND
echo.
echo [3/3] Starting React Native Frontend...

:: Check Node.js
where node >nul 2>&1
if errorlevel 1 (
    echo   [ERROR] Node.js not found. Install Node.js 20+ from https://nodejs.org
    pause
    exit /b
)

cd /d "%ROOT%app"

:: Install deps if needed
if not exist "node_modules\" (
    echo   Installing npm dependencies (this may take 2-5 minutes)...
    call npm install --legacy-peer-deps
    if errorlevel 1 (
        echo   [WARN] npm install had errors. Try running manually: cd app ^&^& npm install --legacy-peer-deps
    )
)

:: Verify key files
if not exist "App.tsx" (
    echo   [ERROR] App.tsx not found — frontend cannot start
    pause
    exit /b
)
if not exist "babel.config.js" (
    echo   [ERROR] babel.config.js not found
    pause
    exit /b
)

:: Start Expo
echo   Starting Expo dev server...
start "AI Tutor — Frontend" cmd /c "cd /d %ROOT%app && npx expo start"
timeout /t 5 /nobreak >nul
echo   [OK] Frontend starting — http://localhost:19006 (web)
exit /b

:: =====================================================
:: STOP ALL
:: =====================================================
:STOP_ALL
echo Stopping all services...
taskkill /FI "WINDOWTITLE eq AI Tutor*" /F >nul 2>&1
taskkill /FI "WINDOWTITLE eq AI — *" /F >nul 2>&1
echo Done.
timeout /t 2 >nul
goto MENU

:: =====================================================
:: TEST ENDPOINTS
:: =====================================================
:TEST_ENDPOINTS
cls
echo ================================================
echo   Testing API Endpoints
echo ================================================
echo.

echo [1/5] Root endpoint...
curl -s http://localhost:%API_PORT%/ 2>nul | findstr "running" >nul && echo   [PASS] API running || echo   [FAIL] API not running — start API first

echo [2/5] Health check...
curl -s http://localhost:%API_PORT%/health 2>nul | findstr "Healthy" >nul && echo   [PASS] All checks healthy || echo   [FAIL] Health check failed

echo [3/5] User registration...
curl -s -X POST http://localhost:%API_PORT%/api/v1/identity/register -H "Content-Type: application/json" -d "{\"email\":\"test@demo.com\",\"name\":\"Demo User\",\"password\":\"demo123\",\"role\":\"Student\"}" 2>nul | findstr "email" >nul && echo   [PASS] Registration works || echo   [FAIL] Registration failed

echo [4/5] Login + JWT...
curl -s -X POST http://localhost:%API_PORT%/api/v1/identity/login -H "Content-Type: application/json" -d "{\"email\":\"admin@demo.com\",\"password\":\"demo123\"}" 2>nul | findstr "token" >nul && echo   [PASS] JWT token generated || echo   [FAIL] Login failed

echo [5/5] Swagger UI...
curl -s -o nul -w "   HTTP %%{http_code}" http://localhost:%API_PORT%/swagger/index.html 2>nul
echo.

echo.
pause
exit /b

:: =====================================================
:: HELP
:: =====================================================
:HELP
cls
echo AI Student Tutor — Run Locally
echo ================================================
echo.
echo USAGE:
echo   run.bat             Interactive menu
echo   run.bat --all       Start all services
echo   run.bat --api       Start .NET API only
echo   run.bat --ai        Start AI services only
echo   run.bat --fe        Start frontend only
echo   run.bat --test      Test all endpoints
echo   run.bat --stop      Kill all services
echo.
echo PORTS:
echo   API — 5000    (http://localhost:5000)
echo   AI  — 8001-8004 (http://localhost:8001/health)
echo   FE  — 19006   (http://localhost:19006 — Expo web)
echo.
echo DATABASE:
echo   RAJIB\SQLEXPRESS (Windows Authentication)
echo   Config: src\Api\appsettings.json
echo.
pause
exit /b

:: =====================================================
:: END
:: =====================================================
:END
echo Goodbye!
timeout /t 2 >nul
exit /b
