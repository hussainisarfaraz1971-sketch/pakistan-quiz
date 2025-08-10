@echo off
echo 🚀 Setting up Pakistan Quiz Game for deployment...

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js is not installed. Please install Node.js 18+ first.
    pause
    exit /b 1
)

echo ✅ Node.js version: 
node --version

REM Install dependencies
echo 📦 Installing dependencies...
call npm install

REM Check if installation was successful
if %errorlevel% neq 0 (
    echo ❌ Failed to install dependencies
    pause
    exit /b 1
)

echo ✅ Dependencies installed successfully

REM Build the project
echo 🔨 Building the project...
call npm run build

REM Check if build was successful
if %errorlevel% neq 0 (
    echo ❌ Build failed. Please check for errors.
    pause
    exit /b 1
)

echo ✅ Build completed successfully

REM Initialize git if not already done
if not exist ".git" (
    echo 📝 Initializing git repository...
    git init
    git add .
    git commit -m "Initial commit: Pakistan Quiz Game for Kids"
    echo ✅ Git repository initialized
) else (
    echo ✅ Git repository already exists
)

echo.
echo 🎉 Setup completed successfully!
echo.
echo 📋 Next steps:
echo 1. Create a GitHub repository
echo 2. Push your code: git remote add origin YOUR_REPO_URL ^&^& git push -u origin main
echo 3. Deploy to Vercel: https://vercel.com
echo.
echo 📖 See DEPLOYMENT.md for detailed instructions
echo.
echo 🚀 To test locally: npm run dev
pause
