@echo off
title Cap nhat Rubix len GitHub / Vercel
cd /d "%~dp0"
echo ==============================================
echo   CAP NHAT RUBIX LEN GITHUB (Vercel tu cap nhat)
echo ==============================================
echo.

where git >nul 2>nul
if errorlevel 1 goto NOGIT

git config user.name >nul 2>nul
if errorlevel 1 goto SETNAME
:NAMEOK

if exist ".git" goto PUSH

echo Lan dau: can noi thu muc nay voi repo GitHub cua Rubix.
echo Vi du: https://github.com/DangQuang0908/rubix.git
set /p REPO=Dan link repo GitHub roi bam Enter: 
if "%REPO%"=="" goto NOREPO
git init -q
git remote add origin "%REPO%"
echo Dang tai lich su repo...
git fetch -q origin
if errorlevel 1 goto FETCHFAIL
set BR=main
git rev-parse --verify -q origin/main >nul 2>nul
if errorlevel 1 set BR=master
git checkout -q -b %BR%
git reset -q --soft origin/%BR%
echo Da noi voi repo, nhanh %BR%.
echo.

:PUSH
for /f "delims=" %%b in ('git rev-parse --abbrev-ref HEAD') do set BR=%%b
git add -A
git diff --cached --quiet
if not errorlevel 1 goto NOCHANGE
set MSG=
set /p MSG=Ghi chu cap nhat (bam Enter de bo qua): 
if "%MSG%"=="" set MSG=Cap nhat Rubix %date% %time:~0,5%
git commit -q -m "%MSG%"
echo Dang day len GitHub...
git push -u origin %BR%
if errorlevel 1 goto PUSHFAIL
echo.
echo XONG! Cho khoang 1 phut roi mo web Rubix de xem ban moi.
pause
exit /b

:NOCHANGE
echo Khong co thay doi nao moi de cap nhat.
pause
exit /b

:SETNAME
echo Git chua biet ten cua ban (chi can nhap 1 lan).
set /p GNAME=Nhap ten (vd Quang): 
set /p GMAIL=Nhap email GitHub: 
git config --global user.name "%GNAME%"
git config --global user.email "%GMAIL%"
goto NAMEOK

:NOGIT
echo May chua cai Git. Dang mo trang tai Git...
echo Cai xong (bam Next lien tuc), mo lai file nay.
start https://git-scm.com/download/win
pause
exit /b

:NOREPO
echo Ban chua dan link repo.
pause
exit /b

:FETCHFAIL
echo Khong tai duoc repo. Kiem tra lai link hoac mang.
rmdir /s /q .git
pause
exit /b

:PUSHFAIL
echo.
echo Day len that bai. Neu hien cua so dang nhap GitHub thi dang nhap roi chay lai file nay.
pause
exit /b
