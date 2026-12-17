# System Architecture

## 1. Purpose

The platform provides a browser interface for uploading Sentinel-2 GeoTIFF imagery, requesting thin-cloud segmentation from a trained CNN, and viewing evaluation information that has been measured offline.

## 2. High-level components

```text
Research notebook (Kaggle)
    ├── Load CloudSEN12+ subset
    ├── Preprocess RGB imagery and masks
    ├── Train/evaluate segmentation models
    └── Export .keras model + measured metrics
                 |
                 v
React + Vite frontend  --->  FastAPI backend
(Netlify)                    (Render / Python host)
                                  |
                                  ├── Rasterio reads GeoTIFF
                                  ├── Preprocesses B04/B03/B02
                                  ├── Loads Keras model
                                  └── Returns mask + summaries
```

## 3. Frontend

The frontend is a single-page React application with routes/pages for:
- Dashboard — project overview and API/model connection state.
- Segmentation — GeoTIFF upload, band selection, scale and threshold controls, prediction display.
- Evaluation — offline held-out test metrics from a JSON file.
- About — dataset and methodology summary.

`frontend/src/api.js` centralises HTTP requests to the backend. `VITE_API_BASE_URL` configures the API origin at build time.

## 4. Backend

`backend/app/main.py` defines a FastAPI service. It:
1. loads the Keras model lazily from `MODEL_PATH`;
2. exposes health and evaluation endpoints;
3. validates the uploaded file and form values;
4. reads requested raster bands in memory using Rasterio;
5. resamples to 256 × 256;
6. divides by the supplied reflectance scale and clips to [0, 1];
7. runs model inference and converts output to a binary mask using the threshold;
8. returns JSON containing prediction summaries and image data URLs.

The model is loaded once and cached in process memory. The API uses `compile=False` when loading for inference.

## 5. Model/data contract

| Property | Expected value |
|---|---|
| Input tensor | 256 × 256 × 3 |
| Channel order | B04, B03, B02 |
| Default scale | 10,000 |
| Normalized range | [0, 1] |
| Positive class | Thin cloud (original label 2) |
| Output | One sigmoid probability per pixel |
| Default threshold | 0.5 |

The training notebook and API preprocessing must remain consistent. Validate the same image patch through both pipelines before a public demonstration.

## 6. Deployment boundary

- Netlify hosts static frontend assets.
- Render (or another Python-capable service) hosts the API.
- The trained model file must be made available to the backend deployment.
- Zenodo is for archiving and citing a research release; it is not an application server.

## 7. Failure handling

The API should return clear HTTP errors for invalid file types, empty files, excessive upload size, invalid bands, invalid scale/threshold, missing model and unreadable rasters. The frontend should display these errors without exposing secrets or internal stack traces.
