---
title: AgroVision Backend
emoji: 🌱
colorFrom: green
colorTo: leaf
sdk: docker
app_port: 7860
pinned: false
---

# AgroVision Flask Backend

This is the Python Flask backend for AgroVision. It is designed to run in a Docker container on Hugging Face Spaces.

## Development and Deployment Details

- **Framework**: Flask
- **Port**: 7860 (Default for Hugging Face Spaces)
- **Deployment**: Automatic Docker build via the included `Dockerfile`
- **Memory Requirements**: Works within the free 16GB RAM CPU tier on Hugging Face
