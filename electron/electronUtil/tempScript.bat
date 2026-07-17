@echo off
    if "%~1"=="payload" (
      netsh wlan start hostednetwork > "%temp%\netsh_output.txt" 2>&1
      exit /b
    )

    echo %~nx0: elevating self
    set vbs=%temp%\getadmin.vbs
    echo Set UAC = CreateObject("Shell.Application") > "%vbs%"
    echo UAC.ShellExecute "%~s0", "payload %~sdp0 %*", "", "runas", 1 >> "%vbs%"
    "%temp%\getadmin.vbs"
    del "%temp%\getadmin.vbs"