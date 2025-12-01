@echo off
cd /d "%~dp0"
npx react-scripts start --localstorage-file=./localstorage.json
pause
