
$ErrorActionPreference = "Stop"

Set-Location $PSScriptRoot

$python = Join-Path $PSScriptRoot `
    "backend\.venv\Scripts\python.exe"

if (-not (Test-Path $python)) {
    throw "Python virtual environment not found."
}

$bytes = New-Object byte[] 32

$rng = [System.Security.Cryptography.RandomNumberGenerator]::Create()

try {
    $rng.GetBytes($bytes)
}
finally {
    $rng.Dispose()
}

$env:CODEBOOK_SESSION_TOKEN = `
    [Convert]::ToBase64String($bytes)

Write-Host "Starting CodeBook backend..." -ForegroundColor Cyan

$backend = Start-Process `
    -FilePath $python `
    -ArgumentList "-m", "uvicorn", "main:app", `
        "--host", "127.0.0.1", "--port", "8001" `
    -WorkingDirectory "$PSScriptRoot\backend" `
    -PassThru

try {

    Start-Sleep -Seconds 3

    if ($backend.HasExited) {
        throw "Backend failed to start."
    }

    Write-Host "Starting CodeBook frontend..." -ForegroundColor Green

    npm.cmd run dev

}
finally {

    if (-not $backend.HasExited) {
        Stop-Process -Id $backend.Id
    }

    Remove-Item Env:CODEBOOK_SESSION_TOKEN `
        -ErrorAction SilentlyContinue

}
