from fastapi import FastAPI, UploadFile, File, Form, Request
from fastapi.responses import JSONResponse
from typing import Optional
import os
from dotenv import load_dotenv
import requests
import base64

load_dotenv()
app = FastAPI()

GROQ_API_KEY = os.environ.get("GROQ_API_KEY")
GROQ_MODEL_NAME = os.environ.get("GROQ_MODEL_NAME", "meta-llama/llama-4-scout-17b-16e-instruct")  # Vision-capable by default
GROQ_API_URL = "https://api.groq.com/openai/v1/chat/completions"

@app.post("/query")
async def query(request: Request):
    form = await request.form()
    image_file = form.get("image")
    text = form.get("text")

    if not image_file and not text:
        return JSONResponse({"error": "Either image or text is required"}, status_code=400)

    # Build the content list
    content = []
    if text:
        content.append({"type": "text", "text": text})

    if image_file:
        image_bytes = await image_file.read()
        image_base64 = base64.b64encode(image_bytes).decode("utf-8")
        mime_type = image_file.content_type
        content.append({
            "type": "image_url",
            "image_url": {
                "url": f"data:{mime_type};base64,{image_base64}",
            }
        })

    # Prepare the payload for Groq API
    headers = {
        "Authorization": f"Bearer {GROQ_API_KEY}",
        "Content-Type": "application/json"
    }
    payload = {
        "model": GROQ_MODEL_NAME,
        "messages": [
            {
                "role": "user",
                "content": content
            }
        ],
        "max_tokens": 1024,
        "temperature": 0.7
    }

    try:
        response = requests.post(GROQ_API_URL, headers=headers, json=payload, timeout=40)
        response.raise_for_status()
        data = response.json()
        response_text = data.get("choices", [{}])[0].get("message", {}).get("content", "")
        return {"answer": response_text}
    except Exception as e:
        print("Error processing request:", e)
        return JSONResponse({"error": "Failed to process request"}, status_code=500)

@app.post("/query-text")
async def query_text(prompt: str = Form(...)):
    # Compatibility endpoint: wrap text-only into unified /query logic
    headers = {
        "Authorization": f"Bearer {GROQ_API_KEY}",
        "Content-Type": "application/json"
    }
    payload = {
        "model": GROQ_MODEL_NAME,
        "messages": [
            {
                "role": "user",
                "content": [{"type": "text", "text": prompt}]
            }
        ],
        "max_tokens": 1024,
        "temperature": 0.7
    }
    try:
        response = requests.post(GROQ_API_URL, headers=headers, json=payload, timeout=40)
        response.raise_for_status()
        data = response.json()
        response_text = data.get("choices", [{}])[0].get("message", {}).get("content", "")
        return {"response": response_text}
    except Exception as e:
        return JSONResponse({"error": str(e)}, status_code=500)

@app.post("/query-image")
async def query_image(file: UploadFile = File(...), prompt: Optional[str] = Form(None)):
    # Build content with optional text + required image
    content = []
    if prompt:
        content.append({"type": "text", "text": prompt})
    image_bytes = await file.read()
    image_base64 = base64.b64encode(image_bytes).decode("utf-8")
    mime_type = file.content_type or "image/jpeg"
    content.append({
        "type": "image_url",
        "image_url": {"url": f"data:{mime_type};base64,{image_base64}"}
    })

    headers = {"Authorization": f"Bearer {GROQ_API_KEY}", "Content-Type": "application/json"}
    payload = {
        "model": GROQ_MODEL_NAME,
        "messages": [{"role": "user", "content": content}],
        "max_tokens": 1024,
        "temperature": 0.7
    }
    try:
        response = requests.post(GROQ_API_URL, headers=headers, json=payload, timeout=40)
        response.raise_for_status()
        data = response.json()
        response_text = data.get("choices", [{}])[0].get("message", {}).get("content", "")
        return {
            "answer": response_text,
            "filename": file.filename,
            "filesize_bytes": len(image_bytes)
        }
    except Exception as e:
        return JSONResponse({"error": str(e)}, status_code=500)