# Start the React app in background
Start-Job -ScriptBlock {
    Set-Location "ClientApp"
    npm start
}

# Wait a bit for React to start
Start-Sleep -Seconds 10

# Start the .NET app
dotnet run