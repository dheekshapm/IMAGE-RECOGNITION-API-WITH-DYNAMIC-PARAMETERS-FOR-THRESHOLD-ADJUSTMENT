import os
from fastapi import FastAPI, File, UploadFile, Query
from fastapi.responses import JSONResponse
from fastapi.middleware.cors import CORSMiddleware
from google.cloud import vision
from google.oauth2 import service_account

# Load credentials and initialize Vision client
credentials = service_account.Credentials.from_service_account_file("key.json")
client = vision.ImageAnnotatorClient(credentials=credentials)

app = FastAPI()

# Enable CORS for frontend development (allow localhost:3000, or '*' for demo)
origins = [
    "http://localhost:3000",
    "https://localhost:3000",
    # Add your deployed frontend URL here if needed
    "*"
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,  # Or ["*"] for full open, but restrict in real prod
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/predict")
async def predict(
    file: UploadFile = File(...),
    threshold: float = Query(0.5, description="Confidence threshold between 0 and 1")
):
    # Read image file
    image_data = await file.read()
    image = vision.Image(content=image_data)

    # Call Cloud Vision API for label detection
    response = client.label_detection(image=image)
    labels = response.label_annotations

    # Filter results by threshold
    results = [
        {"description": label.description, "score": label.score}
        for label in labels if label.score >= threshold
    ]
    return JSONResponse({"results": results, "total_found": len(results)})

@app.get("/")
def root():
    return {"message": "Image Recognition API (Vision, Dynamic Threshold)"}
