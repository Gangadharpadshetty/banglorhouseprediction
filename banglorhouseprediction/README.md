# Bangalore House Price Prediction

Predict Bengaluru house prices with a Flask backend and a minimal HTML/JS frontend.

## Preview

Save your screenshot as `docs/ui.png` to render it here:

![App UI Preview](docs/ui.png)

## Features

- Predict price from inputs: total sqft, BHK, bathrooms, and location
- Pre-trained model loaded from `server/artifacts/`
- Clean client UI with validation and helpful error messages

## Project Structure

```
banglorhouseprediction/
  client/            # Static frontend (app.html, app.css, app.js)
  server/            # Flask API, utilities, and tests
    artifacts/       # Model + columns used by the API
  model/             # Original data and model files (not used by server at runtime)
  requirements.txt   # Python dependencies
```

## Setup (Windows PowerShell)

1) Create and activate a virtual environment
```
python -m venv .venv
. .venv\Scripts\Activate.ps1
```

2) Install dependencies
```
pip install -r requirements.txt
```

## Run the Backend

```
python server\server.py
```

API base: `http://127.0.0.1:5000`

Endpoints:
- `GET /get_location_names` → `{ locations: string[] }`
- `POST /predict_home_price` with form fields `total_sqft`, `bhk`, `bath`, `location` → `{ estimated_price: number }`

## Use the Frontend

Option A: Open the file directly
- Double-click `client/app.html` in Explorer

Option B: Serve locally (recommended)
```
cd client
python -m http.server 8000
```
Open `http://127.0.0.1:8000/app.html`.

Make sure the backend is running on `http://127.0.0.1:5000` so the page can fetch locations and predictions.

## Run Tests

```
python -m unittest discover -s server -p "test_*.py" -v
```

## Troubleshooting

- If the page shows an error on estimate: ensure the backend is running
- If imports fail, re-activate the venv and reinstall deps:
```
. .venv\Scripts\Activate.ps1
pip install -r requirements.txt
```


