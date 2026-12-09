@echo off
cd /d "C:\Users\USER\used-attachments"
if exist .env (
    del .env
    echo Old .env deleted.
)
if exist env-updated.txt (
    ren env-updated.txt .env
    echo env-updated.txt renamed to .env
    echo Done! You can close this window.
) else (
    echo ERROR: env-updated.txt not found in this folder.
)
pause
