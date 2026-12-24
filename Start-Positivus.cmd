@echo off
setlocal
cd /d "%~dp0" || exit /b 1
where npm.cmd >nul 2>nul
if errorlevel 1 (
  echo Install Node.js 24 LTS, then run this file again.
  pause
  exit /b 1
)
if not exist "node_modules\vite\bin\vite.js" (
  call npm.cmd ci
  if errorlevel 1 (
    pause
    exit /b 1
  )
)
call npm.cmd run dev -- --host localhost --port 5173 --open
if errorlevel 1 pause
