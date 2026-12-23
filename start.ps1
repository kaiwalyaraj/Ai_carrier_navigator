Write-Host "==========================================================" -ForegroundColor Cyan
Write-Host "   🧭 PathCraft — AI Career Navigator Platform" -ForegroundColor White
Write-Host "==========================================================" -ForegroundColor Cyan

Write-Host "`n[1/2] Starting Python FastAPI Backend on http://127.0.0.1:8000..." -ForegroundColor Green
$backendProcess = Start-Process -FilePath "python" -ArgumentList "-m uvicorn apps.api.main:app --host 127.0.0.1 --port 8000 --reload" -PassThru -NoNewWindow

Start-Sleep -Seconds 2

Write-Host "[2/2] Starting Next.js 15 Frontend on http://localhost:3000..." -ForegroundColor Green
Set-Location -Path "apps/web"
npm run dev
