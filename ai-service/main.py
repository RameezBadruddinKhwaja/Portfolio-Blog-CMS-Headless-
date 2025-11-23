from fastapi import FastAPI, HTTPException, Depends, Header
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import Optional, List
import os
from dotenv import load_dotenv

load_dotenv()

app = FastAPI(title="Portfolio AI Service", version="1.0.0")

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Configure this properly in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# API Key authentication
API_KEY = os.getenv("AI_API_KEY", "your-secret-api-key")


def verify_api_key(authorization: str = Header(None)):
    if not authorization:
        raise HTTPException(status_code=401, detail="Missing authorization header")

    scheme, _, token = authorization.partition(" ")
    if scheme.lower() != "bearer" or token != API_KEY:
        raise HTTPException(status_code=401, detail="Invalid API key")

    return token


# Request/Response Models
class GenerateOptions(BaseModel):
    tone: Optional[str] = "professional"
    length: Optional[str] = "medium"
    keywords: Optional[List[str]] = []


class GenerateRequest(BaseModel):
    prompt: str = Field(..., min_length=10)
    type: str = Field(..., pattern="^(blog|seo|rewrite)$")
    options: Optional[GenerateOptions] = GenerateOptions()


class SEOMetadata(BaseModel):
    title: str
    description: str
    keywords: List[str]


class GenerateResponse(BaseModel):
    content: str
    metadata: Optional[SEOMetadata] = None


# Health check
@app.get("/")
def root():
    return {"status": "healthy", "service": "Portfolio AI Service"}


@app.get("/health")
def health_check():
    return {"status": "healthy"}


# AI Generation endpoints
@app.post("/generate", response_model=GenerateResponse)
async def generate_content(
    request: GenerateRequest,
    api_key: str = Depends(verify_api_key)
):
    """
    Generate AI content based on the request type.

    This is a template implementation. In production, integrate with:
    - OpenAI API
    - Anthropic Claude
    - Google Gemini
    - Or other LLM providers
    """

    try:
        if request.type == "blog":
            content = generate_blog_post(request.prompt, request.options)
        elif request.type == "seo":
            content, metadata = generate_seo_content(request.prompt, request.options)
            return GenerateResponse(content=content, metadata=metadata)
        elif request.type == "rewrite":
            content = rewrite_content(request.prompt, request.options)
        else:
            raise HTTPException(status_code=400, detail="Invalid generation type")

        return GenerateResponse(content=content)

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


def generate_blog_post(prompt: str, options: GenerateOptions) -> str:
    """
    Generate a blog post based on the prompt.

    Template implementation - replace with actual AI integration.
    """

    tone = options.tone or "professional"
    length = options.length or "medium"

    # This is a template response
    # In production, integrate with an LLM API like OpenAI, Claude, etc.
    template = f"""# {prompt}

## Introduction

This is a template blog post generated based on your prompt: "{prompt}"

In a production environment, this would be replaced with actual AI-generated content using services like:
- OpenAI GPT-4
- Anthropic Claude
- Google Gemini
- Or other LLM providers

## Main Content

The tone is set to: **{tone}**
The length is set to: **{length}**

### Section 1

Your AI-generated content would appear here, tailored to your specific requirements and optimized for your target audience.

### Section 2

More detailed content would follow, maintaining consistency with the requested tone and style.

## Conclusion

This concludes the template blog post. Replace this with your actual AI integration for production use.

---

*Note: This is a template. Integrate with your preferred AI service for actual content generation.*
"""

    return template


def generate_seo_content(prompt: str, options: GenerateOptions) -> tuple[str, SEOMetadata]:
    """
    Generate SEO metadata based on the prompt.

    Template implementation - replace with actual AI integration.
    """

    # Template SEO metadata
    metadata = SEOMetadata(
        title=f"{prompt[:60]}",
        description=f"Comprehensive guide about {prompt.lower()}. Learn everything you need to know.",
        keywords=options.keywords or ["web development", "tutorial", "guide"]
    )

    content = f"SEO-optimized content for: {prompt}"

    return content, metadata


def rewrite_content(prompt: str, options: GenerateOptions) -> str:
    """
    Rewrite existing content with the specified tone.

    Template implementation - replace with actual AI integration.
    """

    tone = options.tone or "professional"

    # Template rewrite
    rewritten = f"""[Content rewritten in {tone} tone]

{prompt}

[This is a template. In production, integrate with an AI service to actually rewrite the content.]
"""

    return rewritten


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
