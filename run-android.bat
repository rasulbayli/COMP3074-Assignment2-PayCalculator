@echo off
setlocal EnableDelayedExpansion
title PayCalculator - Android launcher
cd /d "%~dp0"
set "ANDROID_HOME=%LOCALAPPDATA%\Android\Sdk"
set "PATH=%ANDROID_HOME%\platform-tools;%ANDROID_HOME%\emulator;%PATH%"

where node >nul 2>nul || (echo [ERROR] Node.js is not installed. Install it from https://nodejs.org and run this again. & pause & exit /b 1)
echo Node:
node -v

adb devices | findstr /r "emulator-[0-9]*.*device$" >nul
if errorlevel 1 (
  for /f "delims=" %%A in ('emulator -list-avds') do if not defined AVD set "AVD=%%A"
  if not defined AVD (echo [ERROR] No emulator found. Create one in Android Studio ^> Device Manager. & pause & exit /b 1)
  echo Starting emulator !AVD! ...
  start "" emulator -avd "!AVD!"
)

echo Waiting for the emulator to boot...
adb wait-for-device
:bootwait
for /f "delims=" %%B in ('adb shell getprop sys.boot_completed 2^>nul') do set "BOOT=%%B"
if not "%BOOT%"=="1" (timeout /t 3 >nul & goto bootwait)
echo Emulator ready.

if not exist node_modules (
  echo Installing packages, this takes a minute...
  call npm install > install.log 2>&1 || (echo [ERROR] npm install failed, see install.log & type install.log & pause & exit /b 1)
)

echo Launching the app in Expo Go on the emulator...
call npx expo start --android --port 8090
pause
