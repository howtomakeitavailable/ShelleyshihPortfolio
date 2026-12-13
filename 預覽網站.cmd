@echo off
chcp 65001 >nul
cd /d "%~dp0"
title 作品集本機預覽
where node >nul 2>nul
if errorlevel 1 (
  echo.
  echo   找不到 Node.js。請先到 https://nodejs.org 安裝 LTS 版本，再重新雙擊這個檔案。
  echo.
  pause
  exit /b 1
)
node "tools\preview-server.mjs"
pause
