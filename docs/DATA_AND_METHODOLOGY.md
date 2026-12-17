# Data and Methodology

## 1. Research task

The project studies binary pixel-wise segmentation of thin clouds in Sentinel-2 imagery. It treats the original annotation class `2` as the positive thin-cloud class and groups other valid labelled classes into the negative class, according to the project notebook.

## 2. Dataset

The project uses the CloudSEN12+ high-quality p509 subset. Record the exact Kaggle dataset page/version and the dataset terms in this file before release. Do not redistribute the dataset unless its licence/terms explicitly permit it.

Original label mapping used in the project:
- `0`: clear
- `1`: thick cloud
- `2`: thin cloud
- `3`: cloud shadow

Binary target:
- positive: original label `2`;
- negative: other valid labelled pixels.

Confirm how unlabelled/invalid pixels are handled in the final notebook and describe that handling explicitly. Do not silently include invalid pixels as background.

## 3. Input channels and preprocessing

The web inference contract uses Sentinel-2:
- B04 — red;
- B03 — green;
- B02 — blue.

The research pipeline described for this project uses 509 × 509 patches cropped from the source patch, resized to 256 × 256, normalized by dividing digital numbers by 10,000 and clipped to [0,1]. Masks must be resized with nearest-neighbour interpolation so class IDs are not blended.

The exact crop operation, nodata handling and interpolation choices should be confirmed against the final executed notebook and recorded here.

## 4. Geographic split

The project intends to split by ROI groups so the same ROI does not appear in multiple subsets. This reduces geographic leakage compared with a random patch-level split.

Record the final train/validation/test ROI lists or a reproducible split manifest, seed and counts. Do not copy counts from an earlier run if the final notebook differs.

## 5. Models

### U-Net baseline

A U-Net-style encoder-decoder uses convolutional feature extraction, downsampling, upsampling and skip connections to retain spatial detail for dense pixel predictions.

### MobileNetV2 comparison

A MobileNetV2 encoder with a segmentation decoder is included in the updated research notebook as a transfer-learning comparison. State whether pretrained ImageNet weights were actually downloaded and used. If weights were unavailable and random initialization was used, do not call the run pretrained transfer learning.

## 6. Training and evaluation

Record actual values for:
- epochs and batch size;
- optimizer and learning rate;
- loss and class weighting;
- augmentation operations;
- random seed;
- threshold selection;
- software/hardware versions;
- training duration.

Recommended segmentation metrics include thin-cloud precision, recall, F1, IoU and Dice, along with pixel accuracy and macro-F1. Report confusion matrices and qualitative examples. Use the held-out geographic test subset for final reported performance.

## 7. Results policy

No metric values are supplied in this documentation. Populate the results section only after running the notebook and checking the output. Report per-model results under the same split and evaluation procedure. Include uncertainty or per-ROI variation where possible.
