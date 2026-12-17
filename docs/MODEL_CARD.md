# Model Card: Thin-Cloud Segmentation

## Model identity

- **Project:** Thin Cloud Segmentation Across Geographic Regions
- **Task:** Binary semantic segmentation
- **Model families:** U-Net-style CNN baseline; MobileNetV2 encoder-decoder comparison in the research notebook
- **Export format:** Keras `.keras`
- **Expected model filename:** `thin_cloud_segmentation_model.keras`

## Intended use

Research and educational experimentation with thin-cloud segmentation on Sentinel-2 RGB GeoTIFF imagery. The model is not validated for operational meteorology, aviation, emergency response or other safety-critical decisions.

## Input and output

- Input: `(256, 256, 3)` float tensor.
- Channels: B04, B03, B02 in that order.
- Normalization: training-consistent reflectance scaling, currently documented as DN / 10,000 clipped to [0,1].
- Output: `(batch, 256, 256, 1)` sigmoid probability map.
- Positive class: thin cloud (original annotation label 2).
- Binary mask: probability threshold, default 0.5.

## Training data

CloudSEN12+ high-quality p509 subset. Exact source URL, version, geographic coverage, sample counts and class distribution must be filled in from the final data preparation run.

## Evaluation

No measured model performance is asserted in this card. Add the final geographic held-out test metrics, confusion matrix, threshold, evaluation date and notebook revision after executing the experiment.

## Limitations

- RGB-only input discards information available in other Sentinel-2 spectral bands.
- Performance may vary across geography, season, atmospheric conditions, surface types and sensor processing.
- Thin cloud is difficult to distinguish from haze, bright surfaces and other atmospheric effects.
- A threshold of 0.5 is a starting point, not necessarily the optimal operating threshold.
- Resizing full scenes to 256 × 256 can remove small spatial details.
- Prediction summaries are not accuracy measures without ground truth.

## Ethical and operational considerations

Do not use the model as the sole basis for safety-critical or environmental decisions. Review outputs with domain expertise and independent reference data.
