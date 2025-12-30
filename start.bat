@echo off
echo Starting React development server...
start cmd /k "cd ClientApp && npm start"
timeout /t 5 /nobreak > nul
echo Starting .NET backend...
start cmd /k "dotnet run"
echo Both servers are starting. Access the app at http://localhost:3000/dashboard