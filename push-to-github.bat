@echo off
title Push to GitHub
cd /d "%~dp0"
where git >nul 2>nul || (echo [ERROR] Git is not installed. Install it from https://git-scm.com & pause & exit /b 1)
for /f "delims=" %%N in ('git config user.name') do set "GN=%%N"
if not defined GN git config user.name "Rasul Dadashbayli"
for /f "delims=" %%E in ('git config user.email') do set "GE=%%E"
if not defined GE git config user.email "rasulbayli@users.noreply.github.com"
git rm -r -q --cached .claude 2>nul
git add -A
git commit -q -m "Add student info, custom drawer, native Android project and helper scripts"
git branch -M main
git remote remove origin 2>nul
git remote add origin https://github.com/rasulbayli/COMP3074-Assignment2-PayCalculator.git
git push -u origin main > push.log 2>&1
type push.log
git log --oneline -5 >> push.log
echo.
echo Done. Check push.log
pause
