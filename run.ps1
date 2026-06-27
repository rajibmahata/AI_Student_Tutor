# AI Student Tutor — Run All Services Locally (PowerShell)
#
# Usage:
#   .\run.ps1              Interactive menu
#   .\run.ps1 -All         Start all services
#   .\run.ps1 -Api         Start .NET API only
#   .\run.ps1 -Ai          Start AI services only
#   .\run.ps1 -Frontend    Start frontend only
#   .\run.ps1 -Test        Test all endpoints
#   .\run.ps1 -Stop        Stop all services

param(
    [switch]$All,
    [switch]$Api,
    [switch]$Ai,
    [switch]$Frontend,
    [switch]$Test,
    [switch]$Stop,
    [switch]$Help
)

$Root = Split-Path -Parent $MyInvocation.MyCommand.Path
$ApiPort = 5000
$AiPorts = @(8001, 8002, 8003, 8004)
$Env:ASPNETCORE_ENVIRONMENT = "Development"
$Env:ASPNETCORE_URLS = "http://0.0.0.0:$ApiPort"

function Start-Api {
    Write-Host "`n[1/3] Starting .NET API on port $ApiPort..." -ForegroundColor Cyan
    Set-Location "$Root\src\Api"
    Start-Process dotnet -ArgumentList "run" -WindowStyle Minimized
    Start-Sleep 8
    try {
        $r = Invoke-RestMethod -Uri "http://localhost:$ApiPort/" -TimeoutSec 5
        Write-Host "  [OK] API running — $($r.service) v$($r.version)" -ForegroundColor Green
    } catch {
        Write-Host "  [WAIT] API still starting..." -ForegroundColor Yellow
    }
}

function Start-AiServices {
    Write-Host "`n[2/3] Starting Python AI services..." -ForegroundColor Cyan
    
    if (!(Get-Command python -ErrorAction SilentlyContinue)) {
        Write-Host "  [SKIP] Python not found" -ForegroundColor Yellow
        return
    }

    $services = @(
        @{Name="Content Pipeline"; Dir="content-pipeline"; Port=$AiPorts[0]},
        @{Name="Assessment AI";    Dir="assessment-ai";   Port=$AiPorts[1]},
        @{Name="Voice Tutor";      Dir="tutor-agent";     Port=$AiPorts[2]},
        @{Name="Video Service";    Dir="video-service";    Port=$AiPorts[3]}
    )

    foreach ($svc in $services) {
        Write-Host "  $($svc.Name) (port $($svc.Port))..."
        Start-Process uvicorn -ArgumentList "api.main:app","--host","0.0.0.0","--port",$svc.Port `
            -WorkingDirectory "$Root\ai-services\$($svc.Dir)" -WindowStyle Minimized
        Start-Sleep 2
    }
    Write-Host "  [OK] AI services started" -ForegroundColor Green
}

function Start-Frontend {
    Write-Host "`n[3/3] Starting React Native Frontend..." -ForegroundColor Cyan

    if (!(Get-Command node -ErrorAction SilentlyContinue)) {
        Write-Host "  [SKIP] Node.js not found" -ForegroundColor Yellow
        return
    }

    if (!(Test-Path "$Root\app\node_modules")) {
        Write-Host "  Installing npm dependencies..."
        Set-Location "$Root\app"
        npm install --legacy-peer-deps
    }

    Start-Process npx -ArgumentList "expo","start" -WorkingDirectory "$Root\app" -WindowStyle Minimized
    Write-Host "  [OK] Frontend starting (web: http://localhost:19006)" -ForegroundColor Green
}

function Test-Endpoints {
    Write-Host "`n========================================" -ForegroundColor White
    Write-Host "   Testing API Endpoints" -ForegroundColor White
    Write-Host "========================================" -ForegroundColor White

    $tests = @(
        @{Label="Root";    Method="GET";     Uri="http://localhost:$ApiPort/"},
        @{Label="Health";  Method="GET";     Uri="http://localhost:$ApiPort/health"},
        @{Label="Register";Method="POST";    Uri="http://localhost:$ApiPort/api/v1/identity/register"; Body='{"email":"test@demo.com","name":"Demo","password":"demo123","role":"Student"}'},
        @{Label="Login";   Method="POST";    Uri="http://localhost:$ApiPort/api/v1/identity/login";    Body='{"email":"admin@demo.com","password":"demo123"}'}
    )

    foreach ($t in $tests) {
        try {
            if ($t.Body) {
                $r = Invoke-RestMethod -Method $t.Method -Uri $t.Uri -Body $t.Body -ContentType "application/json" -TimeoutSec 5
            } else {
                $r = Invoke-RestMethod -Method $t.Method -Uri $t.Uri -TimeoutSec 5
            }
            Write-Host "  [$($t.Label)] OK" -ForegroundColor Green
        } catch {
            Write-Host "  [$($t.Label)] FAIL — $($_.Exception.Message)" -ForegroundColor Red
        }
    }
}

function Stop-All {
    Write-Host "Stopping all services..."
    Get-Process | Where-Object { $_.MainWindowTitle -match "AI |dotnet|uvicorn|expo" } | Stop-Process -Force
    Write-Host "Done."
}

function Show-Menu {
    do {
        Clear-Host
        Write-Host "========================================" -ForegroundColor Green
        Write-Host "  AI Student Tutor — Local Server" -ForegroundColor Green
        Write-Host "========================================" -ForegroundColor Green
        Write-Host ""
        Write-Host "  1. Start ALL services"
        Write-Host "  2. Start .NET API only       (port $ApiPort)"
        Write-Host "  3. Start AI services only    (ports $($AiPorts -join ', '))"
        Write-Host "  4. Start Frontend only"
        Write-Host "  5. Stop all services"
        Write-Host "  6. Open API in browser"
        Write-Host "  7. Open Swagger in browser"
        Write-Host "  8. Test endpoints"
        Write-Host "  0. Exit"
        Write-Host ""
        $choice = Read-Host "Select option"

        switch ($choice) {
            "1" { Start-Api; Start-AiServices; Start-Frontend; Start-Sleep 2 }
            "2" { Start-Api }
            "3" { Start-AiServices }
            "4" { Start-Frontend }
            "5" { Stop-All; continue }
            "6" { Start-Process "http://localhost:$ApiPort" }
            "7" { Start-Process "http://localhost:$ApiPort/swagger" }
            "8" { Test-Endpoints; pause }
            "0" { return }
        }
    } while ($choice -ne "0")
}

# Main
if ($Help) {
    Write-Host "AI Student Tutor — Run Locally"
    Write-Host "  .\run.ps1 -All        Start all services"
    Write-Host "  .\run.ps1 -Api        Start API only"
    Write-Host "  .\run.ps1 -Ai         Start AI services only"
    Write-Host "  .\run.ps1 -Frontend   Start frontend only"
    Write-Host "  .\run.ps1 -Test       Test endpoints"
    Write-Host "  .\run.ps1 -Stop       Stop all"
    return
}

if ($All)     { Start-Api; Start-AiServices; Start-Frontend; return }
if ($Api)     { Start-Api; return }
if ($Ai)      { Start-AiServices; return }
if ($Frontend) { Start-Frontend; return }
if ($Test)    { Test-Endpoints; return }
if ($Stop)    { Stop-All; return }

Show-Menu
