#!/bin/bash
set -e

echo "🏗️ Building n8n-nodes-axelar..."

# Clean previous build
rm -rf dist/

# Install dependencies
npm install

# Run build
npm run build

echo "✅ Build complete!"
