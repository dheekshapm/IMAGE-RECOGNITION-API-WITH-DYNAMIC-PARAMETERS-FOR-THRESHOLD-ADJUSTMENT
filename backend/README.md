# Image Recognition API (with Dynamic Threshold + React UI)

This project is a full-stack, submission-ready demo for an image classification REST API using Google Cloud Vision, FastAPI, and Cloud Run, with a modern React frontend for UI.

---

## Backend: FastAPI + Google Cloud Vision + Cloud Run

### 1. **Prepare Your Google Cloud Project**

- Create (or select) your project in Google Cloud Console (example: `image-recognition-dheeksha`)
- Enable these APIs for your project:
    - Cloud Vision API
    - Cloud Run API
    - Cloud Build API

### 2. **Download Service Account Credentials**

- Go to IAM > Service Accounts in the Cloud Console.
- Create or select a service account, give it "Editor" role.
- Create a new key (JSON), download, and rename/move it as `key.json` inside your backend folder.

### 3. **Project Structure**

```
image-api/
├── main.py
├── requirements.txt
├── Dockerfile
├── key.json
├── frontend/
│   └── ... (React files)
```

### 4. **Install Google Cloud SDK & Authenticate**

Install gcloud: https://cloud.google.com/sdk/docs/install

```bash
gcloud auth login
gcloud config set project image-recognition-dheeksha
gcloud services enable vision.googleapis.com run.googleapis.com cloudbuild.googleapis.com
gcloud config set run/region us-central1
gcloud auth configure-docker
```

---

## Backend Setup (Local)

```bash
pip install -r requirements.txt
python -m uvicorn main:app --reload

```
- Local docs at: http://127.0.0.1:8000/docs

---

## Deploy to Cloud Run

```bash
gcloud builds submit --tag gcr.io/image-recognition-dheeksha/image-api
gcloud run deploy image-api --image gcr.io/image-recognition-dheeksha/image-api --platform managed --region us-central1 --allow-unauthenticated
```
- Note the deployed URL shown (e.g. `https://image-api-xxxxxx-uc.a.run.app`).

---

## Frontend: React UI

### 1. **Create React App**

From inside your project folder:

```bash
npx create-react-app frontend
cd frontend
npm start
```

(Or use Vite with: `npm create vite@latest frontend -- --template react`)

### 2. **Configure API URL**

Set the `API_URL` variable in `frontend/src/App.js` to your actual Cloud Run `/predict` endpoint.

### 3. **Replace Contents**

Replace `frontend/src/App.js` and (optionally) `frontend/src/App.css` with the code provided in this repo.

### 4. **Run the UI**

```bash
npm start
```
- Open: http://localhost:3000

---

## Usage

- Upload any image, set the threshold slider, and click "Predict".
- See class labels and confidence bars for the result.
- For deployment, host the `frontend` build on Firebase Hosting, Vercel, or any free static host if you want a public demo UI.

---

## Troubleshooting

- **CORS error?** Make sure your backend's `main.py` uses `CORSMiddleware` and is redeployed to Cloud Run.
- **Vision permissions error?** Make sure `key.json` is for a Service Account with "Editor" or "Vision API User" role.

---

