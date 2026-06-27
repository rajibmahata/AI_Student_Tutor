# AI Student Tutor — Run All Services (PowerShell)
# .\run.ps1 -All    Start everything
# .\run.ps1 -Test   Test endpoints
# .\run.ps1 -Help   Show help

param([switch]$All,[switch]$Api,[switch]$Ai,[switch]$Fe,[switch]$Test,[switch]$Stop,[switch]$Help)

$Root = $PSScriptRoot
$ApiPort = 5000
$AiPorts = @(8001,8002,8003,8004)
$env:DOTNET_SYSTEM_GLOBALIZATION_INVARIANT = "1"

if ($Help) { Get-Help $MyInvocation.MyCommand.Path -Detailed; return }

function Start-Api {
    Write-Host "`n[1/3] Starting .NET API on port $ApiPort..." -ForegroundColor Cyan
    if (!(Get-Command dotnet -ErrorAction SilentlyContinue)) {
        Write-Host "  [ERROR] .NET 8 SDK not found" -ForegroundColor Red; return
    }
    $env:ASPNETCORE_ENVIRONMENT = "Development"
    $env:ASPNETCORE_URLS = "http://0.0.0.0:$ApiPort"
    Start-Process dotnet -ArgumentList "run" -WorkingDirectory "$Root\src\Api" -WindowStyle Minimized
    Start-Sleep 10
    try { $r = Invoke-RestMethod "http://localhost:$ApiPort/" -TimeoutSec 5; Write-Host "  [OK] API running — $($r.service) v$($r.version)" -ForegroundColor Green }
    catch { Write-Host "  [WAIT] Starting... http://localhost:$ApiPort" -ForegroundColor Yellow }
}

function Start-AiServices {
    Write-Host "`n[2/3] Starting Python AI services..." -ForegroundColor Cyan
    if (!(Get-Command python -ErrorAction SilentlyContinue)) {
        Write-Host "  [SKIP] Python not found" -ForegroundColor Yellow; return
    }
    try { python -c "import fastapi" 2>$null } catch {
        Write-Host "  Installing pip deps: fastapi, uvicorn..."
        pip install fastapi uvicorn pydantic -q 2>$null
    }
    $svcs = @("content-pipeline","assessment-ai","tutor-agent","video-service")
    for ($i=0; $i -lt $svcs.Count; $i++) {
        $port = $AiPorts[$i]
        Write-Host "  $($svcs[$i]) (port $port)..."
        Start-Process uvicorn -ArgumentList "api.main:app","--host","0.0.0.0","--port",$port -WorkingDirectory "$Root\ai-services\$($svcs[$i])" -WindowStyle Minimized
        Start-Sleep 3
    }
    Write-Host "  [OK] AI services started" -ForegroundColor Green
}

function Start-Frontend {
    Write-Host "`n[3/3] Starting React Native Frontend..." -ForegroundColor Cyan
    if (!(Get-Command node -ErrorAction SilentlyContinue)) {
        Write-Host "  [ERROR] Node.js not found" -ForegroundColor Red; return
    }
    $appDir = "$Root\app"
    if (!(Test-Path "$appDir\node_modules")) {
        Write-Host "  Installing npm deps (2-5 min)..."
        Set-Location $appDir; npm install --legacy-peer-deps
    }
    if (!(Test-Path "$appDir\App.tsx")) { Write-Host "  [ERROR] App.tsx missing" -ForegroundColor Red; return }
    Start-Process npx -ArgumentList "expo","start" -WorkingDirectory $appDir -WindowStyle Minimized
    Write-Host "  [OK] Frontend — http://localhost:19006" -ForegroundColor Green
}

function Test-Endpoints {
    Write-Host "`n=== Testing API ===" -ForegroundColor White
    @(
        @{N="Root";     U="http://localhost:$ApiPort/"},
        @{N="Health";   U="http://localhost:$ApiPort/health"},
        @{N="Register"; U="http://localhost:$ApiPort/api/v1/identity/register"; M="POST"; B='{"email":"t@d.com","name":"Demo","password":"d123","role":"Student"}'},
        @{N="Login";    U="http://localhost:$ApiPort/api/v1/identity/login";    M="POST"; B='{"email":"admin@d.com","password":"d123"}'}
    ) | ForEach-Object {
        try {
            $r = if ($_.B) { Invoke-RestMethod -Method $_.M -Uri $_.U -Body $_.B -ContentType "application/json" -TimeoutSec 5 }
                  else      { Invoke-RestMethod -Uri $_.U -TimeoutSec 5 }
            Write-Host "  [$($_.N)] PASS" -ForegroundColor Green
        } catch { Write-Host "  [$($_.N)] FAIL — $($_.Exception.Message)" -ForegroundColor Red }
    }
}

function Stop-All {
    Write-Host "Stopping..."
    Get-Process | ? { $_.MainWindowTitle -match "AI |dotnet|uvicorn|expo" } | Stop-Process -Force
    Write-Host "Done."
}

function Show-Menu {
    do {
        Clear-Host
        Write-Host "========================================" -ForegroundColor Green
        Write-Host "  AI Student Tutor — Local Server" -ForegroundColor Green
        Write-Host "========================================" -ForegroundColor Green
        Write-Host "  API: http://localhost:$ApiPort  |  DB: RAJIB\SQLEXPRESS"
        Write-Host "  1. Start ALL     4. Frontend only      7. Open API"
        Write-Host "  2. API only       5. Stop all          8. Open Swagger"
        Write-Host "  3. AI only        6. Test endpoints    0. Exit"
        $c = Read-Host "`nSelect"
        switch ($c) { "1"{Start-Api;Start-AiServices;Start-Frontend} "2"{Start-Api} "3"{Start-AiServices} "4"{Start-Frontend} "5"{Stop-All} "6"{Test-Endpoints;pause} "7"{start "http://localhost:$ApiPort"} "8"{start "http://localhost:$ApiPort/swagger"} }
    } while ($c -ne "0")
}

# Main
if ($All)     { Start-Api; Start-AiServices; Start-Frontend; return }
if ($Api)     { Start-Api; return }
if ($Ai)      { Start-AiServices; return }
if ($Fe)      { Start-Frontend; return }
if ($Test)    { Test-Endpoints; return }
if ($Stop)    { Stop-All; return }
Show-Menu
