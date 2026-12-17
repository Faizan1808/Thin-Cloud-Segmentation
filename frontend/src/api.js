const API_BASE = (
  import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000"
).replace(/\/$/, "");
export async function getHealth() {
  const r = await fetch(`${API_BASE}/api/health`);
  if (!r.ok) throw new Error(`API health check failed (${r.status})`);
  return r.json();
}
export async function getEvaluation() {
  const r = await fetch(`${API_BASE}/api/evaluation`);
  if (!r.ok) throw new Error(`Evaluation request failed (${r.status})`);
  return r.json();
}
export async function predictGeoTIFF({
  file,
  redBand,
  greenBand,
  blueBand,
  reflectanceScale,
  threshold,
}) {
  const form = new FormData();
  form.append("file", file);
  form.append("red_band", redBand);
  form.append("green_band", greenBand);
  form.append("blue_band", blueBand);
  form.append("reflectance_scale", reflectanceScale);
  form.append("threshold", threshold);
  const r = await fetch(`${API_BASE}/api/predict`, {
    method: "POST",
    body: form,
  });
  const data = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(data.detail || `Prediction failed (${r.status})`);
  return data;
}
