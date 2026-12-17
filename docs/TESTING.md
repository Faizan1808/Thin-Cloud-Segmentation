# Testing and Validation Plan

## 1. Backend smoke tests

With the backend running:

```bash
curl http://127.0.0.1:8000/
curl http://127.0.0.1:8000/api/health
curl http://127.0.0.1:8000/api/evaluation
```

Confirm that the model status is true before testing predictions.

## 2. Prediction validation

Use a small GeoTIFF test fixture for which band order, scaling and expected dimensions are known. Check:
- valid TIFF accepted;
- PNG/JPEG rejected;
- empty file rejected;
- invalid band index rejected;
- scale <= 0 rejected;
- threshold outside (0,1) rejected;
- oversized upload rejected;
- missing model returns 503;
- nodata/invalid raster handling is sensible.

## 3. Notebook-to-API parity

Choose one exact image patch and run it through:
1. notebook preprocessing and model inference;
2. API GeoTIFF preprocessing and model inference.

Compare the normalized input tensor, probability map and thresholded mask. Differences can arise from crop, resampling, nodata handling, channel order, scaling, clipping or threshold.

## 4. Scientific validation

- Ensure ROI groups do not overlap across train/validation/test.
- Calculate metrics only on labelled held-out test pixels.
- Report class imbalance and per-class precision/recall/F1.
- Include IoU and Dice for the thin-cloud class.
- Inspect false positives and false negatives visually.
- Compare U-Net and MobileNetV2 on the same held-out split.
- Record runtime, model size and hardware.
- Repeat experiments or report variability where feasible.

## 5. Frontend checks

- Dashboard loads when API is available and shows a meaningful pending state when it is not.
- Upload controls validate file type and required parameters.
- Loading and error states are visible.
- Results are labelled as predictions, not verified ground truth.
- Evaluation page does not display placeholder metrics as measured results.
- Direct route refresh works for all SPA pages after deployment.

## 6. Release gate

Do not tag a research release until the model file, preprocessing contract, actual evaluation metrics, README, dependency files, license/data terms and known limitations have been reviewed.
