@echo off
chcp 65001 >nul
echo ============================================================
echo   КОНВЕРТАЦІЯ HTML → PDF
echo ============================================================
echo.

echo Спробую встановити Playwright...
python -m pip install playwright --quiet
python -m playwright install chromium --quiet

echo.
echo Запускаю конвертацію...
python html_to_pdf.py

pause

