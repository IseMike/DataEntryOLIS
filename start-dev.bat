@echo off
setlocal

REM Start the React dev server in a new window
start "Frontend" cmd /k "cd frontend && npm install && npm start"

REM Start the Spring Boot backend
gradlew.bat bootRun

endlocal

