@echo off
title Copy project to C:\pc and open in Android Studio
rem React Native's C++ build exceeds the Windows 260-character path limit in deep folders,
rem so build from a short path: C:\pc
subst R: /D >nul 2>nul
if not exist C:\pc mkdir C:\pc || (echo Could not create C:\pc & pause & exit /b 1)
echo Copying project to C:\pc ...
robocopy "%~dp0." C:\pc /E /NFL /NDL /NJH /NP /XD .git .cxx .idea .expo "%~dp0android\.gradle" "%~dp0android\build" "%~dp0android\app\build" /XF *.log *.mp4 *.zip > "%~dp0copy.log"
if %ERRORLEVEL% GEQ 8 (echo Copy failed, see copy.log & pause & exit /b 1)
echo Opening C:\pc\android in Android Studio...
start "" "C:\Program Files\Android\Android Studio\bin\studio64.exe" "C:\pc\android"
