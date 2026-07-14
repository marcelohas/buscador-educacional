@echo off
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Nao foi possivel encontrar o Node.js.
  echo Consulte o README para outras formas de iniciar o sistema.
  pause
  exit /b 1
)
start "EvidenciaEdu servidor" /min node servidor-local.js
timeout /t 2 /nobreak >nul
start "" "http://127.0.0.1:8000/pesquisa.html"
echo EvidenciaEdu iniciado em http://127.0.0.1:8000
echo Mantenha esta janela aberta enquanto estiver usando o sistema.
echo Para encerrar, feche esta janela e a janela minimizada do servidor.
pause
