#!/bin/bash
# CLIENT-LEAD-MANAGEMENT - Mac/Linux Setup Script

echo ""
echo "========================================"
echo "CLIENT-LEAD-MANAGEMENT - Setup Script"
echo "========================================"
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "ERROR: Node.js is not installed!"
    echo "Please install Node.js from https://nodejs.org/"
    exit 1
fi

echo "✓ Node.js detected"
node --version

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "ERROR: npm is not installed!"
    exit 1
fi

echo "✓ npm detected"
npm --version
echo ""

# Setup Backend
echo "========================================"
echo "Setting up Backend..."
echo "========================================"
cd backend

if [ -d "node_modules" ]; then
    echo "✓ Backend dependencies already installed"
else
    echo "Installing backend dependencies..."
    npm install
    if [ $? -ne 0 ]; then
        echo "ERROR: Failed to install backend dependencies"
        exit 1
    fi
    echo "✓ Backend dependencies installed"
fi

if [ -f ".env" ]; then
    echo "✓ Backend .env already exists"
else
    echo "Creating backend .env file..."
    cp .env.example .env
    echo "✓ Backend .env created - Please edit with your MongoDB URI"
fi

cd ..
echo ""

# Setup Frontend
echo "========================================"
echo "Setting up Frontend..."
echo "========================================"
cd frontend

if [ -d "node_modules" ]; then
    echo "✓ Frontend dependencies already installed"
else
    echo "Installing frontend dependencies..."
    npm install
    if [ $? -ne 0 ]; then
        echo "ERROR: Failed to install frontend dependencies"
        exit 1
    fi
    echo "✓ Frontend dependencies installed"
fi

if [ -f ".env" ]; then
    echo "✓ Frontend .env already exists"
else
    echo "Creating frontend .env file..."
    cp .env.example .env
    echo "✓ Frontend .env created"
fi

cd ..
echo ""

# Summary
echo "========================================"
echo "Setup Complete!"
echo "========================================"
echo ""
echo "Next Steps:"
echo "1. Edit backend/.env with your MongoDB URI"
echo "2. Open two terminal windows:"
echo ""
echo "   Terminal 1 - Backend:"
echo "   cd backend"
echo "   npm run dev"
echo ""
echo "   Terminal 2 - Frontend:"
echo "   cd frontend"
echo "   npm start"
echo ""
echo "3. Open http://localhost:3000 in your browser"
echo "4. Register and start adding leads!"
echo ""
echo "For more help, see QUICKSTART.md and README.md"
echo ""
