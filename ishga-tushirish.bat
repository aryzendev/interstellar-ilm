@echo off
rem Interstellar ilmi saytini lokal serverda ochadi (Python kerak)
cd /d "%~dp0"
start "" http://localhost:8765/
python -m http.server 8765
