# API Reference

Base URL for local development: `http://127.0.0.1:8000`

FastAPI's generated interactive documentation is available at `/docs`; OpenAPI JSON is normally available at `/openapi.json`.

## `GET /`

Returns the service name and links to health and interactive documentation.

## `GET /api/health`

Reports API status, whether the model loaded, model path/error information and the expected input contract.

Example response shape:

```json
{
  "status": "ok",
  "model_loaded": true,
  "model_path": ".../backend/model/thin_cloud_segmentation_model.keras",
  "model_error": null,
  "expected_input": [256, 256, 3],
  "expected_channels": ["B04 red", "B03 green", "B02 blue"],
  "thin_cloud_label": 2
}
```

`model_loaded: true` is required before inference can be used.

## `GET /api/evaluation`

Returns offline evaluation metrics from `backend/evaluation_metrics.json`.

If the file is absent, the API returns `available: false`. Populate the file with measured held-out test results only.

## `POST /api/predict`

Content type: `multipart/form-data`

| Field | Type | Default | Description |
|---|---|---:|---|
| `file` | file | required | GeoTIFF `.tif` or `.tiff` |
| `red_band` | integer | 4 | 1-based index for B04 |
| `green_band` | integer | 3 | 1-based index for B03 |
| `blue_band` | integer | 2 | 1-based index for B02 |
| `reflectance_scale` | float | 10000 | Divisor applied to raw values |
| `threshold` | float | 0.5 | Probability threshold, strictly between 0 and 1 |

### Successful response

The exact JSON response includes prediction information and rendered PNG data URLs; inspect the current implementation in `backend/app/main.py` or `/docs` for the authoritative response schema. The service reports predicted-mask summaries, not ground-truth evaluation metrics.

### Error responses

| HTTP status | Meaning |
|---|---|
| 400 | Unsupported/empty file, invalid band, invalid scale/threshold, invalid raster |
| 413 | Upload exceeds configured maximum |
| 503 | Model missing or could not be loaded |
| 500 | Unexpected processing or evaluation-file error |

## Configuration

| Environment variable | Purpose | Default |
|---|---|---|
| `MODEL_PATH` | Model file path | `backend/model/thin_cloud_segmentation_model.keras` |
| `MAX_UPLOAD_MB` | Maximum upload size | `100` |
| `CORS_ORIGINS` | Comma-separated allowed browser origins | `http://localhost:5173` |
| `RED_BAND` | Default red band index | `4` |
| `GREEN_BAND` | Default green band index | `3` |
| `BLUE_BAND` | Default blue band index | `2` |

Band indexes are 1-based. Defaults must be checked against the TIFF metadata.
