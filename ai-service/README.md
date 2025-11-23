# AI Microservice

FastAPI-based microservice for AI-powered content generation features.

## Features

- Blog post generation
- SEO metadata generation
- Content rewriting
- API key authentication
- CORS enabled

## Setup

1. Create a virtual environment:
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

2. Install dependencies:
```bash
pip install -r requirements.txt
```

3. Create `.env` file:
```bash
cp .env.example .env
```

4. Set your API key in `.env`:
```
AI_API_KEY=your-secret-api-key
```

## Running Locally

```bash
uvicorn main:app --reload --port 8000
```

The service will be available at `http://localhost:8000`

## API Documentation

Once running, visit:
- Swagger UI: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`

## Endpoints

### `POST /generate`

Generate AI content.

**Request:**
```json
{
  "prompt": "How to build a REST API with FastAPI",
  "type": "blog",
  "options": {
    "tone": "professional",
    "length": "medium",
    "keywords": ["fastapi", "python", "api"]
  }
}
```

**Headers:**
```
Authorization: Bearer your-api-key
```

## Docker Deployment

Build:
```bash
docker build -t portfolio-ai-service .
```

Run:
```bash
docker run -p 8000:8000 -e AI_API_KEY=your-key portfolio-ai-service
```

## Production Deployment

Deploy to:
- Railway
- Render
- Fly.io
- AWS Lambda
- Google Cloud Run

## Integration with Main App

Set these environment variables in your Next.js app:

```
AI_API_URL=https://your-ai-service-url.com
AI_API_KEY=your-secret-api-key
```

## Template Implementation

⚠️ **Note**: The current implementation uses template responses. For production:

1. Integrate with an LLM provider (OpenAI, Claude, etc.)
2. Add proper error handling and rate limiting
3. Implement caching for frequently requested content
4. Add request validation and sanitization
5. Set up monitoring and logging
