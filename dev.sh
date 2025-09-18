#!/bin/bash

# Module Federation Demo - Development Script
# This script kills any existing processes on ports 3001-3004 and starts all projects

set -e

echo "🚀 Starting Module Federation Demo..."

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Function to kill processes on specific ports
kill_port() {
    local port=$1
    local pids=$(lsof -ti:$port 2>/dev/null || true)
    
    if [ -n "$pids" ]; then
        print_warning "Killing processes on port $port: $pids"
        echo $pids | xargs kill -9 2>/dev/null || true
        sleep 2
        # Double-check and force kill if still running
        local remaining_pids=$(lsof -ti:$port 2>/dev/null || true)
        if [ -n "$remaining_pids" ]; then
            print_warning "Force killing remaining processes on port $port: $remaining_pids"
            echo $remaining_pids | xargs kill -9 2>/dev/null || true
            sleep 1
        fi
    else
        print_status "Port $port is free"
    fi
}

# Function to wait for a service to be ready
wait_for_service() {
    local url=$1
    local name=$2
    local max_attempts=30
    local attempt=1
    
    print_status "Waiting for $name to be ready..."
    
    while [ $attempt -le $max_attempts ]; do
        if curl -s -o /dev/null -w "%{http_code}" "$url" | grep -q "200"; then
            print_success "$name is ready!"
            return 0
        fi
        
        echo -n "."
        sleep 1
        attempt=$((attempt + 1))
    done
    
    print_error "$name failed to start after $max_attempts seconds"
    return 1
}

# No logs directory needed

# Clean up existing processes
print_status "Cleaning up existing processes..."

# Kill all webpack processes first
print_status "Killing all webpack processes..."
pkill -f "webpack serve" 2>/dev/null || true
pkill -f "webpack-dev-server" 2>/dev/null || true
sleep 3

# Kill processes on specific ports
kill_port 4019  # host19
kill_port 3018  # remote18
kill_port 3019  # remote19
kill_port 4018  # host18

# Final cleanup - kill any remaining node processes that might be using our ports
print_status "Final cleanup of any remaining processes..."
for port in 4019 3018 3019 4018; do
    pids=$(lsof -ti:$port 2>/dev/null || true)
    if [ -n "$pids" ]; then
        print_warning "Final cleanup: killing processes on port $port: $pids"
        echo $pids | xargs kill -9 2>/dev/null || true
    fi
done

sleep 2

# Verify all ports are free
print_status "Verifying all ports are free..."
for port in 4019 3018 3019 4018; do
    pids=$(lsof -ti:$port 2>/dev/null || true)
    if [ -n "$pids" ]; then
        print_error "Port $port is still in use by processes: $pids"
        print_error "Please manually kill these processes and try again"
        exit 1
    fi
done

print_success "All ports are free! Starting services..."

# Start remote18 (React 18)
print_status "Starting remote18 (React 18) on port 3018..."
cd remote18
npm start &
REMOTE18_PID=$!
cd ..

# Start remote19 (React 19)
print_status "Starting remote19 (React 19) on port 3019..."
cd remote19
npm start &
REMOTE19_PID=$!
cd ..

# Wait for remotes to be ready
wait_for_service "http://localhost:3018/remoteEntry.js" "remote18"
wait_for_service "http://localhost:3019/remoteEntry.js" "remote19"

# Start host19 (React 19)
print_status "Starting host19 (React 19) on port 4019..."
cd host19
npm start &
HOST19_PID=$!
cd ..

# Start host18 (React 18)
print_status "Starting host18 (React 18) on port 4018..."
cd host18
npm start &
HOST18_PID=$!
cd ..

# Wait for hosts to be ready
wait_for_service "http://localhost:4019" "host19"
wait_for_service "http://localhost:4018" "host18"

# Function to cleanup on exit
cleanup() {
    print_warning "Shutting down all services..."
    
    # Kill all background processes
    kill $REMOTE18_PID 2>/dev/null || true
    kill $REMOTE19_PID 2>/dev/null || true
    kill $HOST19_PID 2>/dev/null || true
    kill $HOST18_PID 2>/dev/null || true
    
    # Kill any remaining processes on our ports
    kill_port 4019
    kill_port 3018
    kill_port 3019
    kill_port 4018
    
    print_success "All services stopped!"
    exit 0
}

# Set up signal handlers
trap cleanup SIGINT SIGTERM

print_success "🎉 All services are running!"
echo ""
echo "📱 Applications:"
echo "  • host18 (React 18): http://localhost:4018"
echo "  • host19 (React 19): http://localhost:4019"
echo ""
echo "🔗 Remotes:"
echo "  • remote18 (React 18): http://localhost:3018"
echo "  • remote19 (React 19): http://localhost:3019"
echo ""
echo "Press Ctrl+C to stop all services"

# Keep script running
wait
