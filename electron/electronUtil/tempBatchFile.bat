@echo off
    tasklist | findstr /i "xampp-control.exe" > nul
    if "%errorlevel%" neq "0" (
        start "" "C:\xampp\xampp-control.exe"
    )