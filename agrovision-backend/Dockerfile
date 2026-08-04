FROM python:3.11-slim

# Install standard system dependencies
RUN apt-get update && apt-get install -y --no-install-recommends \
    build-essential \
    libsqlite3-dev \
    && rm -rf /var/lib/apt/lists/*

# Set working directory
WORKDIR /app

# Copy requirements and install python packages
COPY requirements.txt /app/
RUN pip install --no-cache-dir --upgrade pip && \
    pip install --no-cache-dir -r requirements.txt

# Copy application files
COPY . /app/

# Create writeable directories for uploads and reports
RUN mkdir -p /app/static/uploads /app/static/reports && \
    chmod -R 777 /app/static

# Expose the default port for Hugging Face Spaces (7860)
EXPOSE 7860

# Run Flask backend with Gunicorn
# Bind dynamically to the port provided by the hosting environment ($PORT), defaulting to 7860
CMD ["sh", "-c", "gunicorn --bind 0.0.0.0:${PORT:-7860} --workers 1 --threads 4 --timeout 120 app:app"]

