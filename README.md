# Module Federation Demo — React 18 & 19 Hosts with Mixed-React Microfrontends

This repository demonstrates Module Federation with React 18 and React 19, showing different sharing strategies and isolation patterns.

## Project Structure

```
mf-demo/
├── host18/          # React 18 host (port 4018)
├── host19/          # React 19 host (port 4019)
├── remote18/        # React 18 remote (port 3018)
├── remote19/        # React 19 remote (port 3019)
└── dev.sh           # Development script to run all projects
```

## Applications

### Host18 (React 18)

- **URL**: http://localhost:4018
- **Strategy**: Shares React 18 with remote18 (singleton)
- **Remote18**: Uses shared React 18 (no Shadow DOM)
- **Remote19**: Isolated React 19 (with Shadow DOM)

### Host19 (React 19)

- **URL**: http://localhost:4019
- **Strategy**: Shares React 19 with remote19 (singleton)
- **Remote18**: Isolated React 18 (with Shadow DOM)
- **Remote19**: Uses shared React 19 (no Shadow DOM)

### Remotes

- **Remote18**: React 18 microfrontend (port 3018)
- **Remote19**: React 19 microfrontend (port 3019)

## Quick Start

### Option 1: Run All Projects (Recommended)

```bash
# Install dependencies for all projects
npm run install:all

# Start all services with one command
./dev.sh
```

This will:

- Kill any existing processes on ports 3018, 3019, 4018, 4019
- Start all services in the correct order
- Wait for each service to be ready
- Display all URLs and log locations
- Handle cleanup on Ctrl+C

### Option 2: Manual Setup

```bash
# Terminal 1: React 18 remote
cd remote18 && npm install && npm start

# Terminal 2: React 19 remote
cd remote19 && npm install && npm start

# Terminal 3: React 18 host
cd host18 && npm install && npm start

# Terminal 4: React 19 host
cd host19 && npm install && npm start
```

## Development Script Features

The `dev.sh` script provides:

- **Automatic cleanup**: Kills existing processes on all used ports
- **Service health checks**: Waits for each service to be ready
- **Colored output**: Easy-to-read status messages
- **Log management**: Redirects logs to `logs/` directory
- **Graceful shutdown**: Handles Ctrl+C to stop all services
- **Error handling**: Stops on failures with clear error messages

## Module Federation Strategies

### React Version Matching (Singleton Sharing)

When host and remote use the same React version:

- Use `singleton: true` in shared configuration
- Smaller bundle sizes
- Shared React instance
- No Shadow DOM needed

### React Version Mismatch (Isolation)

When host and remote use different React versions:

- Use `singleton: false` or no sharing
- Each remote bundles its own React
- Use Shadow DOM for style isolation
- Prevents version conflicts

## Key Learnings

1. **Version Compatibility**: Never share React between different major versions
2. **Isolation Patterns**: Use Shadow DOM for style isolation when needed
3. **Bundle Optimization**: Singleton sharing reduces bundle size for matching versions
4. **Development Experience**: Proper tooling and scripts improve productivity

## Troubleshooting

### Port Conflicts

If you get "address already in use" errors:

```bash
# Kill all processes on the used ports
./dev.sh  # This will clean up automatically
```

### Module Federation Errors

- Ensure all services are running before accessing hosts
- Check browser console for detailed error messages
- Verify remoteEntry.js files are accessible

### Logs

Check the `logs/` directory for detailed service logs:

- `logs/remote18.log`
- `logs/remote19.log`
- `logs/host18.log`
- `logs/host19.log`

## Architecture Benefits

This setup demonstrates:

- **Microfrontend Independence**: Each remote can be developed and deployed independently
- **Technology Flexibility**: Mix React 18 and 19 in the same application
- **Performance Optimization**: Choose sharing vs isolation based on requirements
- **Developer Experience**: Hot reloading and proper development tooling
