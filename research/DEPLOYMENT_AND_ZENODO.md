# Deployment and Zenodo checklist

## Netlify
- [ ] Push repository to GitHub.
- [ ] Import repository in Netlify.
- [ ] Base directory: `frontend`.
- [ ] Build command: `npm run build`.
- [ ] Publish directory: `dist`.
- [ ] Set `VITE_API_BASE_URL` to the deployed API origin.
- [ ] Test direct refresh on `/segmentation`, `/evaluation` and `/about`.

## Render backend
- [ ] Deploy `backend` as a Python web service.
- [ ] Add the actual trained `.keras` model to the deployment.
- [ ] Set `MODEL_PATH` and exact Netlify origin in `CORS_ORIGINS`.
- [ ] Test `/api/health` and `/docs`.
- [ ] Confirm `model_loaded: true`.
- [ ] Test using a GeoTIFF with verified band order and scaling.

## Zenodo
- [ ] Prepare source archive without the original dataset unless redistribution is permitted.
- [ ] Include README, source code, requirements, model card and evaluation description.
- [ ] Include trained model only after reviewing size and licensing.
- [ ] Document input channels, scaling, binary target definition and limitations.
- [ ] Publish a version and record the DOI.
