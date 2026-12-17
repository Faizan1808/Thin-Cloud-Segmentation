import React from "react";
import { useRef, useState } from "react";
import {
  UploadCloud,
  FileImage,
  Play,
  LoaderCircle,
  AlertCircle,
  CheckCircle2,
  SlidersHorizontal,
  Download,
} from "lucide-react";
import { predictGeoTIFF } from "../api";
export default function Segmentation({ health }) {
  const input = useRef(null),
    [file, setFile] = useState(null),
    [red, setRed] = useState(4),
    [green, setGreen] = useState(3),
    [blue, setBlue] = useState(2),
    [scale, setScale] = useState(10000),
    [threshold, setThreshold] = useState(0.15),
    [result, setResult] = useState(null),
    [busy, setBusy] = useState(false),
    [error, setError] = useState(""),
    [drag, setDrag] = useState(false);
  function choose(f) {
    setError("");
    setResult(null);
    if (!f) return;
    if (!/\.tiff?$/i.test(f.name) && !/\.jpe?g?$/i.test(f.name) && !/\.png$/i.test(f.name)) {
      setError("Choose a GeoTIFF file (.tif or .tiff or .jpg or .jpeg).");
      return;
    }
    setFile(f);
  }
  async function run() {
    if (!file) return;
    setBusy(true);
    setError("");
    setResult(null);
    try {
      setResult(
        await predictGeoTIFF({
          file,
          redBand: red,
          greenBand: green,
          blueBand: blue,
          reflectanceScale: scale,
          threshold,
        }),
      );
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <>
      <Intro
        title="Thin-cloud segmentation"
        text="Upload a Sentinel-2 GeoTIFF and run the trained CNN to generate a pixel-level thin-cloud prediction."
      />
      <div className="seg-grid">
        <section className="panel">
          <div className="panel-head">
            <div>
              <h3>Input imagery</h3>
              <p>GeoTIFF raster upload</p>
            </div>
            <UploadCloud className="muted-icon" />
          </div>
          <div
            className={`drop ${drag ? "drag" : ""}`}
            onClick={() => input.current?.click()}
            onDragOver={(e) => {
              e.preventDefault();
              setDrag(true);
            }}
            onDragLeave={() => setDrag(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDrag(false);
              choose(e.dataTransfer.files?.[0]);
            }}
          >
            <input
              ref={input}
              hidden
              type="file"
              accept=".tif,.tiff,.jpg,.jpeg,.png"
              onChange={(e) => choose(e.target.files?.[0])}
            />
            <UploadCloud size={29} />
            <b>{file ? file.name : "Drop your GeoTIFF here"}</b>
            <span>
              {file
                ? `${(file.size / 1048576).toFixed(2)} MB selected`
                : "or click to browse your files"}
            </span>
            <small>Accepted: GeoTIFF (.tif, .tiff), JPG, JPEG and PNG</small>
          </div>
          {file && (
            <div className="selected">
              <FileImage size={16} />
              <span>{file.name}</span>
              <button
                onClick={() => {
                  setFile(null);
                  setResult(null);
                }}
              >
                Remove
              </button>
            </div>
          )}
          <div className="settings-title">
            <SlidersHorizontal size={17} /> Preprocessing settings
          </div>
          <p className="helper">
            Band indexes are 1-based positions in the uploaded TIFF. Verify band
            order from its metadata.
          </p>
          <div className="fields three">
            <Field label="Red · B04"  value={red} set={setRed} />
            <Field label="Green · B03" value={green} set={setGreen} />
            <Field label="Blue · B02" value={blue} set={setBlue} />
          </div>
          <div className="fields two">
            <Field
              label="Reflectance scale"
              value={scale}
              set={setScale}
              step="any"
            />
            <div className="field">
              <label>
                Probability threshold <b>{threshold.toFixed(2)}</b>
              </label>
              <input
                type="range"
                min=".1"
                max=".9"
                step=".05"
                value={threshold}
                onChange={(e) => setThreshold(Number(e.target.value))}
              />
            </div>
          </div>
          <div className="info">
            <AlertCircle size={17} />
            <span>
              Notebook preprocessing uses B04/B03/B02, divides integer DN by
              10,000 and clips to [0,1]. If the TIFF already stores reflectance
              in [0,1], set scale to 1.
            </span>
          </div>
          {error && (
            <div className="error">
              <AlertCircle size={17} />
              {error}
            </div>
          )}
          <button
            className="btn primary full"
            disabled={!file || busy || !health?.model_loaded}
            onClick={run}
          >
            {busy ? (
              <>
                <LoaderCircle className="spin" /> Running model…
              </>
            ) : (
              <>
                <Play size={16} /> Run segmentation
              </>
            )}
          </button>
          {!health?.model_loaded && (
            <p className="helper warning">
              Backend model is not connected. Add the trained .keras file and
              confirm /api/health reports model_loaded=true.
            </p>
          )}
        </section>
        <section className="panel result-panel">
          <div className="panel-head">
            <div>
              <h3>Segmentation output</h3>
              <p>Prediction preview and summary</p>
            </div>
            <FileImage className="muted-icon" />
          </div>
          {!result && !busy && (
            <div className="empty-result">
              <div>
                <FileImage size={34} />
              </div>
              <b>Your results will appear here</b>
              <p>
                Upload a GeoTIFF and run the model to view the RGB image,
                predicted mask and overlay.
              </p>
            </div>
          )}
          {busy && (
            <div className="empty-result">
              <LoaderCircle className="spin" size={32} />
              <b>Processing satellite imagery</b>
              <p>Reading raster bands and running CNN inference.</p>
            </div>
          )}
          {result && (
            <>
              <div className="success">
                <CheckCircle2 size={17} /> Segmentation completed
              </div>
              <div className="image-grid">
                <Tile title="Original RGB" src={result.images.rgb} />
                <Tile
                  title="Predicted thin-cloud mask"
                  src={result.images.mask}
                />
                <Tile title="Prediction overlay" src={result.images.overlay} />
              </div>
              <div className="result-stats">
                <Summary
                  label="Predicted thin-cloud area"
                  value={`${result.prediction.predicted_thin_cloud_percent}%`}
                />
                <Summary
                  label="Mean pixel probability"
                  value={`${result.prediction.mean_probability_percent}%`}
                />
                <Summary
                  label="Raster dimensions"
                  value={`${result.raster.width} × ${result.raster.height}`}
                />
              </div>
              <p className="helper">{result.prediction.note}</p>
              <a
                className="btn secondary"
                href={result.images.mask}
                download="thin-cloud-predicted-mask.png"
              >
                <Download size={16} /> Download mask PNG
              </a>
            </>
          )}
        </section>
      </div>
    </>
  );
}
function Intro({ title, text }) {
  return (
    <div className="page-intro">
      <div className="eyebrow">INFERENCE WORKSPACE</div>
      <h1>{title}</h1>
      <p>{text}</p>
    </div>
  );
}
function Field({ label, value, set, step = 1 }) {
  return (
    <div className="field">
      <label>{label}</label>
      <input
        type="number"
        min="0"
        step={step}
        value={value}
        onChange={(e) => set(Number(e.target.value))}
      />
    </div>
  );
}
function Tile({ title, src }) {
  return (
    <div className="tile">
      <b>{title}</b>
      <img src={src} alt={title} />
    </div>
  );
}
function Summary({ label, value }) {
  return (
    <div>
      <small>{label}</small>
      <b>{value}</b>
    </div>
  );
}
