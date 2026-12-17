# Deployment Guide

## Prerequisites

- GitHub repository containing the project source.
- Trained Keras model file exported by the executed notebook.
- Netlify account for the frontend.
- Render (or another Python-capable host) for the backend.
- Verified environment variables and CORS origin.

## Backend deployment (Render)

1. Push the repository to GitHub.
2. Create a new Web Service and connect the repository.
3. Set Root Directory to `backend`.
4. Build command: `pip install -r requirements.txt`.
5. Start command: `uvicorn app.main:app --host 0.0.0.0 --port $PORT`.
6. Set environment variables:
   - `MODEL_PATH=model/thin_cloud_segmentation_model.keras`
   - `CORS_ORIGINS=https://YOUR-SITE.netlify.app`
   - `MAX_UPLOAD_MB=100`
7. Ensure the trained model is available at the configured path.
8. Test `/api/health`, `/api/evaluation` and `/docs`.

TensorFlow and raster processing can require substantial memory and disk. Check the hosting plan's current limits before selecting a free tier. Do not commit credentials or secret tokens.

## Frontend deployment (Netlify)

1. Import the GitHub repository.
2. Set Base directory to `frontend`.
3. Build command: `npm run build`.
4. Publish directory: `dist`.
5. Set `VITE_API_BASE_URL` to the backend origin, for example `https://YOUR-API.onrender.com`.
6. Deploy and test dashboard, segmentation, evaluation and about routes.
7. Test direct page refresh to confirm SPA fallback configuration works.

Vite environment variables are embedded at build time; redeploy after changing them.

## Model hosting

The model binary is not included in the source ZIP. Keep it in a suitable model artifact store or deployment storage and document how the backend obtains it. If Git LFS is used, verify hosting limits and ensure the deployment platform can fetch the LFS object.

## Zenodo archive

1. Prepare a versioned source release.
2. Include source code, docs, dependency manifests, model card and evaluation description.
3. Include model weights only after reviewing size and licensing.
4. Do not bundle the original CloudSEN12+ dataset unless redistribution is allowed.
5. Publish the release and record the DOI in the repository metadata.
6. Zenodo archives/cites the research artefact; it does not host the live API.
