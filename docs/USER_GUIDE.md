# User Guide

## 1. Start the application

Follow the root README to start the backend and frontend. Confirm `GET /api/health` reports `model_loaded: true`.

## 2. Prepare a GeoTIFF

Use a Sentinel-2 GeoTIFF with the required spectral channels. Before upload, inspect its metadata and confirm:
- which band index contains B04 (red);
- which band index contains B03 (green);
- which band index contains B02 (blue);
- whether values are raw digital numbers or already scaled reflectance;
- the coordinate reference system and pixel dimensions.

Do not assume band indexes 4/3/2 for every TIFF. A three-band RGB GeoTIFF may use 1/2/3.

## 3. Run segmentation

1. Open the Segmentation page.
2. Select a `.tif` or `.tiff` file.
3. Enter the 1-based band indexes matching B04, B03 and B02.
4. Set reflectance scale to 10,000 for Sentinel-2 integer DN when that matches the training pipeline. Use 1 only when values are already reflectance in [0,1].
5. Choose a probability threshold between 0 and 1 (default 0.5).
6. Submit the image and wait for the API response.
7. Inspect the probability/mask visualisation and prediction summary.

## 4. Understand the output

The model predicts a probability for each output pixel. The threshold converts probabilities into a binary mask:
- probability at or above threshold → predicted thin cloud;
- probability below threshold → predicted other.

Predicted cloud coverage is a model output, not a verified accuracy score. Without a ground-truth annotation for the uploaded scene, the platform cannot calculate precision, recall, F1, IoU or Dice.

## 5. Evaluation page

The Evaluation page displays offline metrics from the held-out test set. It should remain in a pending/unavailable state until real measured metrics are copied from the executed research notebook.

## 6. Common issues

- **Model unavailable:** check that the `.keras` file exists at `MODEL_PATH`; inspect `/api/health`.
- **Incorrect band count:** check the GeoTIFF band indexes and use 1-based indexes.
- **Unusual colours or poor mask:** verify channel order and reflectance scale; compare the API input against the notebook preprocessing.
- **413 upload error:** the file exceeds `MAX_UPLOAD_MB`; increase only after considering memory and hosting limits.
- **CORS error:** add the exact frontend origin to `CORS_ORIGINS`, including scheme and hostname.
- **Prediction differs from notebook:** verify resize method, band order, scaling, clipping, nodata handling and threshold.
