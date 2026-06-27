@echo off
title AI Student Tutor — Local Server
color 0A
setlocal enabledelayedexpansion

:: =====================================================
:: AI Student Tutor — Run All Services Locally
:: =====================================================
:: Prerequisites:
::   .NET 8 SDK     — https://dotnet.microsoft.com/download
::   Python 3.11+   — https://python.org/downloads
::   Node.js 20+    — https://nodejs.org
::   SQL Server     — RAJIB\SQLEXPRESS (Windows Auth)
:: =====================================================

set ROOT=%~dp0
set API_PORT=5000
set AI_PORT_START=8001

:: ----- Check for help flag -----
if "%1"=="--help" goto HELP
if "%1"=="-h" goto HELP
if "%1"=="/?" goto HELP

:: ----- Menu -----
:MENU
cls
echo ================================================
echo   AI Student Tutor — Local Server
echo ================================================
echo.
echo   1. Start ALL services (API + AI + Frontend)
echo   2. Start .NET API only       (port %API_PORT%)
echo   3. Start AI services only    (ports %AI_PORT_START%-%AI_PORT_START%+3)
echo   4. Start Frontend only       (Expo)
echo   5. Stop all services
echo   6. Open API in browser
echo   7. Open Swagger in browser
echo   8. Test endpoints
echo   0. Exit
echo.
set /p choice="Select option [1-8, 0]: "

if "%choice%"=="1" goto START_ALL
if "%choice%"=="2" goto START_API
if "%choice%"=="3" goto START_AI
if "%choice%"=="4" goto START_FRONTEND
if "%choice%"=="5" goto STOP_ALL
if "%choice%"=="6" goto OPEN_API
if "%choice%"=="7" goto OPEN_SWAGGER
if "%choice%"=="8" goto TEST
if "%choice%"=="0" goto END
goto MENU

:: =====================================================
:: START ALL SERVICES
:: =====================================================
:START_ALL
cls
echo ================================================
echo   Starting ALL services...
echo ================================================
echo.

call :START_API_FUNC
call :START_AI_FUNC
call :START_FRONTEND_FUNC

echo.
echo ================================================
echo   All services started!
echo ================================================
echo.
echo   API:        http://localhost:%API_PORT%
echo   Swagger:    http://localhost:%API_PORT%/swagger
echo   AI Health:  http://localhost:%AI_PORT_START%/health
echo   Frontend:   http://localhost:19006 (web)
echo.
echo   Press any key to return to menu...
pause >nul
goto MENU

:: =====================================================
:: START .NET API
:: =====================================================
:START_API
cls
call :START_API_FUNC
echo Press any key to return to menu...
pause >nul
goto MENU

:START_API_FUNC
echo.
echo [1/3] Starting .NET API on port %API_PORT%...
set ASPNETCORE_ENVIRONMENT=Development
set ASPNETCORE_URLS=http://0.0.0.0:%API_PORT%
cd /d "%ROOT%src\Api"
start "AI Student Tutor — API" cmd /k dotnet run
timeout /t 8 /nobreak >nul
curl -s http://localhost:%API_PORT%/ >nul 2>&1 && echo   [OK] API is running || echo   [WAIT] API still starting...
exit /b

:: =====================================================
:: START AI SERVICES
:: =====================================================
:START_AI
cls
call :START_AI_FUNC
echo Press any key to return to menu...
pause >nul
goto MENU

:START_AI_FUNC
echo.
echo [2/3] Starting Python AI services...
echo   Checking Python...

python --version >nul 2>&1
if errorlevel 1 (
    echo   [SKIP] Python not found. Install Python 3.11+ then run: pip install -r ai-services\requirements.txt
    exit /b
)

pip show fastapi >nul 2>&1
if errorlevel 1 (
    echo   Installing Python dependencies...
    pip install fastapi uvicorn pydantic -q
)

set /a P2=%AI_PORT_START%+1
set /a P3=%AI_PORT_START%+2
set /a P4=%AI_PORT_START%+3

echo   Content Pipeline    (port %AI_PORT_START%)...
start "AI — Content Pipeline"    cmd /k "cd /d %ROOT%ai-services\content-pipeline  && uvicorn api.main:app --host 0.0.0.0 --port %AI_PORT_START%"
timeout /t 2 /nobreak >nul

echo   Assessment AI       (port %P2%)...
start "AI — Assessment"         cmd /k "cd /d %ROOT%ai-services\assessment-ai   && uvicorn api.main:app --host 0.0.0.0 --port %P2%"
timeout /t 2 /nobreak >nul

echo   Voice Tutor Agent   (port %P3%)...
start "AI — Voice Tutor"       cmd /k "cd /d %ROOT%ai-services\tutor-agent      && uvicorn api.main:app --host 0.0.0.0 --port %P3%"
timeout /t 2 /nobreak >nul

echo   Video Service       (port %P4%)...
start "AI — Video Service"     cmd /k "cd /d %ROOT%ai-services\video-service     && uvicorn api.main:app --host 0.0.0.0 --port %P4%"
timeout /t 2 /nobreak >nul

echo   [OK] AI services started
exit /b

:: =====================================================
:: START FRONTEND
:: =====================================================
:START_FRONTEND
cls
call :START_FRONTEND_FUNC
echo Press any key to return to menu...
pause >nul
goto MENU

:START_FRONTEND_FUNC
echo.
echo [3/3] Starting React Native Frontend...
echo   Checking Node.js...

node --version >nul 2>&1
if errorlevel 1 (
    echo   [SKIP] Node.js not found. Install Node.js 20+ from https://nodejs.org
    exit /b
)

cd /d "%ROOT%app"

if not exist "node_modules\" (
    echo   Installing npm dependencies (this may take a while)...
    call npm install --legacy-peer-deps
)

echo   Starting Expo dev server...
start "AI Student Tutor — Frontend" cmd /k "cd /d %ROOT%app && npx expo start"
timeout /t 5 /nobreak >nul
echo   [OK] Frontend starting (web: http://localhost:19006)

exit /b

:: =====================================================
:: STOP ALL
:: =====================================================
:STOP_ALL
echo Stopping all services...
taskkill /FI "WINDOWTITLE eq AI Student Tutor*" /F >nul 2>&1
taskkill /FI "WINDOWTITLE eq AI — *" /F >nul 2>&1
echo Done.
timeout /t 2 >nul
goto MENU

:: =====================================================
:: OPEN IN BROWSER
:: =====================================================
:OPEN_API
start http://localhost:%API_PORT%
echo Opened API in browser.
timeout /t 2 >nul
goto MENU

:OPEN_SWAGGER
start http://localhost:%API_PORT%/swagger
echo Opened Swagger UI in browser.
timeout /t 2 >nul
goto MENU

:: =====================================================
:: TEST ENDPOINTS
:: =====================================================
:TEST
cls
echo ================================================
echo   Testing API Endpoints...
echo ================================================
echo.

echo [1] Root...
curl -s http://localhost:%API_PORT%/ 2>nul && echo   [OK] || echo   [FAIL] API not running

echo [2] Register...
curl -s -X POST http://localhost:%API_PORT%/api/v1/identity/register -H "Content-Type: application/json" -d "{\"email\":\"test@demo.com\",\"name\":\"Demo User\",\"password\":\"demo123\",\"role\":\"Student\"}" 2>nul && echo   [OK] || echo   [FAIL]

echo [3] Login...
curl -s -X POST http://localhost:%API_PORT%/api/v1/identity/login -H "Content-Type: application/json" -d "{\"email\":\"admin@demo.com\",\"password\":\"demo123\"}" 2>nul && echo   [OK] || echo   [FAIL]

echo [4] Health...
curl -s http://localhost:%API_PORT%/health 2>nul && echo   [OK] || echo   [FAIL]

echo [5] Swagger UI...
curl -s -o nul -w "   HTTP %%{http_code}" http://localhost:%API_PORT%/swagger/index.html 2>nul && echo "" || echo "   [FAIL]"

echo.
echo AI Services (may be SKIP if Python not installed):
curl -s http://localhost:%AI_PORT_START%/health 2>nul | findstr "healthy" >nul && echo   Content Pipeline [OK] || echo   Content Pipeline [SKIP]

echo.
echo Press any key to return to menu...
pause >nul
goto MENU

:: =====================================================
:: HELP
:: =====================================================
:HELP
cls
echo ================================================
echo   AI Student Tutor — Run Locally
echo ================================================
echo.
echo   USAGE:
echo     run.bat              Interactive menu
echo     run.bat --all        Start all services
echo     run.bat --api        Start .NET API only
echo     run.bat --ai         Start AI services only
echo     run.bat --frontend   Start frontend only
echo.
echo   PORTS:
echo     API:       5000
echo     AI:        8001-8004
echo     Frontend:  19006 (Expo web)
echo.
echo   DATABASE:
echo     RAJIB\SQLEXPRESS (Windows Auth) — configured in appsettings.json
echo.
echo   QUICK TEST (PowerShell):
echo     Invoke-RestMethod http://localhost:5000/
echo     Invoke-RestMethod -Method Post -Uri http://localhost:5000/api/v1/identity/login -Body '{"email":"admin@demo.com","password":"demo123"}' -ContentType "application/json"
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
