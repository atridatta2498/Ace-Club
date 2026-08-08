@echo off
REM ==============================
REM Deployment Script: Ace Club
REM ==============================

cd /d "F:\Ace Club\frontend"

echo ==============================
echo Building React Application...
echo ==============================

REM Run build
call npm run build

REM Check if build failed
IF %ERRORLEVEL% NEQ 0 (
  echo ❌ Build Failed! Not Reloading Backend.
  pause
  exit /b
)

echo ==============================
echo Restarting Backend (PM2)...
echo ==============================

REM PM2 restart backend
pm2 restart aceclub-backend

IF %ERRORLEVEL% NEQ 0 (
  echo ⚠️ PM2 restart failed! Check backend logs.
  pause
  exit /b
)

echo ==============================
echo ✅ Deployment Successful!
echo ==============================

pause
