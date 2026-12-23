# Thin Cloud Segmentation Platform

A research prototype for pixel-wise thin-cloud segmentation in Sentinel-2 GeoTIFF imagery. The repository combines a React web interface, a FastAPI inference service, and research notebooks used to train and evaluate segmentation models.

> **Research status:** This repository is a software and research prototype. Add the trained model and measured evaluation outputs before presenting it as a validated operational system. Do not publish estimated metrics.

## Project at a glance

- **Task:** Binary semantic segmentation — thin cloud versus other labelled pixels.
- **Dataset:** CloudSEN12+ high-quality p509 subset (`https://www.kaggle.com/datasets/mulinn/cloudsen12-plus-high`, portal: `https://cloudsen12.github.io/`).
- **Kaggle Notebook:** `https://www.kaggle.com/code/faizan1808/thin-cloud-segmentation`
- **Zenodo DOI:** `https://doi.org/10.5281/zenodo.25488156`
- **Live Frontend:** `https://thin-cloud.netlify.app/`
- **Input:** 256 × 256 × 3 RGB tensor, channel order B04, B03, B02.
- **Preprocessing:** digital numbers divided by 10,000 and clipped to [0, 1] (change the scale only when raster metadata confirms a different representation).
- **Positive target:** original annotation label `2` (thin cloud).
- **Frontend:** React 18, Vite, React Router, Recharts and Lucide.
- **Backend:** FastAPI, TensorFlow/Keras, Rasterio, NumPy and Pillow.
- **Deployment target:** Netlify (frontend) and Render (backend).

## Repository structure

```text
thin-cloud-segmentation/
├── backend/
│   ├── app/
│   │   └── main.py
│   ├── model/
│   │   └── thin_cloud_segmentation_model.keras   # add trained model; not committed by default
│   ├── evaluation_metrics.template.json
│   ├── requirements.txt
│   ├── .env.example
│   └── render.yaml
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   ├── api.js
│   │   └── styles.css
│   ├── package.json
│   ├── .env.example
│   └── netlify.toml
├── notebook/
│   ├── thin-cloud.ipynb
│   └── thin_cloud_phase2_unet_mobilenetv2.ipynb
├── docs/
│   ├── ARCHITECTURE.md
│   ├── API_REFERENCE.md
│   ├── USER_GUIDE.md
│   ├── MODEL_CARD.md
│   ├── DATA_AND_METHODOLOGY.md
│   ├── TESTING.md
│   ├── DEPLOYMENT.md
│   ├── CONTRIBUTING.md
│   └── LIMITATIONS_AND_SECURITY.md
├── research/
└── CITATION.cff
```

The exact folder names may be adjusted to match the final code. Keep the notebooks in `notebook/`; keep the exported `.keras` file in `backend/model/` for the local deployment layout.

## Quick start

### 1. Backend

Use Python 3.10 or 3.11 in a virtual environment.

```bash
cd backend
python -m venv .venv
source .venv/bin/activate          # macOS/Linux
# .venv\Scripts\activate           # Windows PowerShell
pip install -r requirements.txt
```

Place the trained model at `backend/model/thin_cloud_segmentation_model.keras`, then run:

```bash
uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

- Health: http://127.0.0.1:8000/api/health
- Interactive API docs: http://127.0.0.1:8000/docs

### 2. Frontend

Open a second terminal:

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Set `VITE_API_BASE_URL` in `frontend/.env` if the API is not at the default local URL. Open the Vite URL printed in the terminal (normally http://localhost:5173).

## Model compatibility requirements

The inference API expects:
- input shape `(256, 256, 3)`;
- channels ordered B04, B03, B02;
- reflectance scaling consistent with training;
- a single-channel sigmoid output `(batch, height, width, 1)`.

The upload form uses **1-based GeoTIFF band indexes**. Defaults 4/3/2 are correct only if those indexes correspond to B04/B03/B02 in the uploaded TIFF. For a three-band RGB file, indexes may be 1/2/3. Verify the raster metadata before prediction.

## Evaluation results

The Evaluation page reads `backend/evaluation_metrics.json`. Start from `backend/evaluation_metrics.template.json` and populate it only with actual held-out test results produced by the executed notebook. Do not publish placeholder values or results from the training set as test performance.

The live prediction endpoint has no ground-truth mask, so it cannot calculate accuracy, precision, recall, F1, IoU or Dice for an uploaded image. It can report prediction-derived summaries only.

## Documentation

- [Architecture](docs/ARCHITECTURE.md)
- [API reference](docs/API_REFERENCE.md)
- [User guide](docs/USER_GUIDE.md)
- [Data and methodology](docs/DATA_AND_METHODOLOGY.md)
- [Model card](docs/MODEL_CARD.md)
- [Testing and validation](docs/TESTING.md)
- [Deployment](docs/DEPLOYMENT.md)
- [Contributing](docs/CONTRIBUTING.md)
- [Limitations and security](docs/LIMITATIONS_AND_SECURITY.md)

## Reproducibility and research integrity

Record the exact dataset version/source, notebook revision, random seed, split definition, model configuration, training duration, dependency versions and test metrics. Geographic train/validation/test partitions should remain separated by ROI as implemented in the research pipeline. Do not claim generalisation to all geographic regions without sufficient independent geographic testing.

## License and data

This project is licensed under the MIT License. You are free to use, modify, distribute, and reuse the project's source code in accordance with the terms of the MIT License.

The MIT License applies to the software code developed by the project authors. Third-party datasets, Sentinel-2 imagery, pretrained weights, and other external assets remain subject to their respective licenses and usage terms.
