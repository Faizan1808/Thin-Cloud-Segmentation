# Limitations and Security Notes

## Scientific limitations

- The current web contract uses only B04/B03/B02 RGB channels.
- The input is resized to 256 × 256, which can discard spatial detail.
- A binary target merges non-thin-cloud labelled classes into one negative class.
- A model trained on one geographic distribution may not generalize to unseen regions.
- Cloud/haze/bright-surface confusion is possible.
- Prediction confidence is not calibrated uncertainty.
- The live API does not have ground truth for arbitrary uploads and therefore cannot calculate accuracy metrics for them.

## Input and service security

- Keep upload limits enabled and set them according to available memory.
- Deploy behind HTTPS.
- Restrict CORS to known frontend origins in production.
- Do not expose debug stack traces or secrets to clients.
- Treat uploaded GeoTIFFs as untrusted input.
- Consider request timeouts, rate limiting, authentication and temporary-file cleanup before public deployment.
- Avoid logging uploaded raster contents or sensitive metadata.
- Keep dependencies patched and review TensorFlow/Rasterio compatibility.

## Data and intellectual property

The software license does not cover third-party datasets, satellite imagery, pretrained weights, icons or other assets. Check each source's terms and cite it. Do not publish API keys, access tokens, private imagery or personal data.
