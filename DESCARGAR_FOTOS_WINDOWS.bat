@echo off

chcp 65001 >nul

echo Descargando fotos de Unsplash a assets\img\fotos ...

cd /d "%~dp0"

if not exist "assets\img\fotos" mkdir "assets\img\fotos"

powershell -NoProfile -Command "Invoke-WebRequest -Uri 'https://images.unsplash.com/photo-1744060204728-f68e434a3edf?auto=format&fit=crop&w=1800&q=78' -OutFile 'assets\img\fotos\hero.jpg'" && echo   OK hero.jpg

powershell -NoProfile -Command "Invoke-WebRequest -Uri 'https://images.unsplash.com/photo-1639660299469-9e9279364c97?auto=format&fit=crop&w=1800&q=78' -OutFile 'assets\img\fotos\entrenamiento.jpg'" && echo   OK entrenamiento.jpg

powershell -NoProfile -Command "Invoke-WebRequest -Uri 'https://images.unsplash.com/photo-1740226174906-7ada0fda7d96?auto=format&fit=crop&w=1800&q=78' -OutFile 'assets\img\fotos\retos.jpg'" && echo   OK retos.jpg

powershell -NoProfile -Command "Invoke-WebRequest -Uri 'https://images.unsplash.com/photo-1762169794874-aedbe2be0771?auto=format&fit=crop&w=1800&q=78' -OutFile 'assets\img\fotos\comunidad.jpg'" && echo   OK comunidad.jpg

powershell -NoProfile -Command "Invoke-WebRequest -Uri 'https://images.unsplash.com/photo-1740226174487-90feffd82dda?auto=format&fit=crop&w=1800&q=78' -OutFile 'assets\img\fotos\recompensas.jpg'" && echo   OK recompensas.jpg

powershell -NoProfile -Command "Invoke-WebRequest -Uri 'https://images.unsplash.com/photo-1532384748853-8f54a8f476e2?auto=format&fit=crop&w=1800&q=78' -OutFile 'assets\img\fotos\app.jpg'" && echo   OK app.jpg

powershell -NoProfile -Command "Invoke-WebRequest -Uri 'https://images.unsplash.com/photo-1590333748338-d629e4564ad9?auto=format&fit=crop&w=1800&q=78' -OutFile 'assets\img\fotos\banner.jpg'" && echo   OK banner.jpg

powershell -NoProfile -Command "Invoke-WebRequest -Uri 'https://images.unsplash.com/photo-1654130491481-dc83a0a05e4e?auto=format&fit=crop&w=1800&q=78' -OutFile 'assets\img\fotos\mateo.jpg'" && echo   OK mateo.jpg

if not exist "assets\img\nike" mkdir "assets\img\nike"
powershell -NoProfile -Command "Invoke-WebRequest -Uri 'https://images.unsplash.com/photo-1580906853149-f82f7601d205?auto=format&fit=crop&w=1200&q=80' -OutFile 'assets\img\nike\af1.jpg'" && echo   OK nike\af1.jpg
powershell -NoProfile -Command "Invoke-WebRequest -Uri 'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=1200&q=80' -OutFile 'assets\img\nike\pegasus41.jpg'" && echo   OK nike\pegasus41.jpg
powershell -NoProfile -Command "Invoke-WebRequest -Uri 'https://images.unsplash.com/photo-1559478293-ed32557862a5?auto=format&fit=crop&w=1200&q=80' -OutFile 'assets\img\nike\aj1.jpg'" && echo   OK nike\aj1.jpg
powershell -NoProfile -Command "Invoke-WebRequest -Uri 'https://images.unsplash.com/photo-1579446650032-86effeeb3389?auto=format&fit=crop&w=1200&q=80' -OutFile 'assets\img\nike\am97.jpg'" && echo   OK nike\am97.jpg
powershell -NoProfile -Command "Invoke-WebRequest -Uri 'https://images.unsplash.com/photo-1465877783223-4eba513e27c6?auto=format&fit=crop&w=1200&q=80' -OutFile 'assets\img\nike\huarache.jpg'" && echo   OK nike\huarache.jpg
echo.

echo Listo. Ya puedes abrir index.html o subir la carpeta a GitHub.

pause

