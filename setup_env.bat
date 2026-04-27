@echo off
echo Setting up Python Virtual Environment...
python -m venv venv

echo Activating Virtual Environment...
call venv\Scripts\activate.bat

echo Installing dependencies...
pip install -r requirements.txt

echo.
echo =======================================================
echo Setup complete! 
echo To run your app in the future:
echo 1. Activate the environment: venv\Scripts\activate
echo 2. Run the application: python run.py
echo =======================================================
pause
