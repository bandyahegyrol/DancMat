@echo off
cd /d "%~dp0"
where node.exe >nul 2>nul
if errorlevel 1 (
 echo A YouTube vezerleshez telepitsd a Node.js LTS verziot: https://nodejs.org/
 echo Ezutan inditsd ujra az Inditas.cmd fajlt.
 pause
 exit /b 1
)
start "Tancmatrac - YouTube" /min node.exe Lejatszo.cjs
start "" "Tancmatrac-javitott.html"
