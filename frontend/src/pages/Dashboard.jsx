import React from "react";
import { Link } from "react-router-dom";
import {
  Satellite,
  Layers3,
  BrainCircuit,
  ShieldCheck,
  ScanLine,
  ArrowRight,
  Cloud,
  Activity,
} from "lucide-react";
export default function Dashboard({ health }) {
  return (
    <>
      <section className="hero">
        <div>
          <div className="eyebrow">REMOTE SENSING · COMPUTER VISION</div>
          <h1>
            Understand thin clouds
            <br />
            <em>from satellite imagery.</em>
          </h1>
          <p>
            Explore a CNN-based segmentation workflow designed to identify
            thin-cloud pixels in Sentinel-2 imagery and examine performance
            across geographic regions.
          </p>
          <div className="actions">
            <Link className="btn primary" to="/segmentation">
              <ScanLine size={17} /> Start segmentation <ArrowRight size={16} />
            </Link>
            <Link className="btn secondary" to="/about">
              Explore methodology
            </Link>
          </div>
        </div>
        <div className="hero-art">
          <div className="orbit o1" />
          <div className="orbit o2" />
          <div className="satellite">
            <Satellite size={70} />
          </div>
          <span className="tag tag1">● SENTINEL-2</span>
          <span className="tag tag2">
            <Cloud size={14} /> CLOUD MASK ANALYSIS
          </span>
          <span className="coords">
            52°31' N<br />
            13°24' E
          </span>
        </div>
      </section>
      <div className="section-title">
        <div>
          <div className="eyebrow">OVERVIEW</div>
          <h2>Research at a glance</h2>
        </div>
      </div>
      <div className="stats">
        <Stat
          icon={Satellite}
          label="Input imagery"
          value="Sentinel-2"
          detail="B04 · B03 · B02 RGB bands"
        />
        <Stat
          icon={Layers3}
          label="Segmentation classes"
          value="2"
          detail="Thin cloud / other labelled pixels"
        />
        <Stat
          icon={BrainCircuit}
          label="Architecture"
          value="U-Net CNN"
          detail="Convolutional encoder-decoder"
        />
        <Stat
          icon={ShieldCheck}
          label="Model status"
          value={health?.model_loaded ? "Connected" : "Pending"}
          detail={
            health?.model_loaded
              ? "API reports model loaded"
              : "Add trained .keras model to API"
          }
        />
      </div>
      <div className="two-col">
        <section className="panel">
          <div className="panel-head">
            <div>
              <h3>Project workflow</h3>
              <p>From satellite image to segmentation output</p>
            </div>
            <Activity className="muted-icon" />
          </div>
          <div className="workflow">
            <div>
              <b>01</b>
              <span>
                <strong>Upload GeoTIFF</strong>
                <small>Select Sentinel-2 RGB bands.</small>
              </span>
            </div>
            <div>
              <b>02</b>
              <span>
                <strong>Run CNN inference</strong>
                <small>Apply the trained segmentation model.</small>
              </span>
            </div>
            <div>
              <b>03</b>
              <span>
                <strong>Inspect results</strong>
                <small>Review mask, overlay and prediction summary.</small>
              </span>
            </div>
          </div>
        </section>
        <section className="panel">
          <div className="panel-head">
            <div>
              <h3>Held-out evaluation</h3>
              <p>Actual Kaggle test results</p>
            </div>
            <ShieldCheck className="muted-icon" />
          </div>
          <div className="empty-note">
            <Activity size={25} />
            <b>Evaluation results pending</b>
            <p>
              Add measured metrics from the executed notebook to{" "}
              <code>backend/evaluation_metrics.json</code>.
            </p>
            <Link to="/evaluation">View evaluation page →</Link>
          </div>
        </section>
      </div>
      <section className="panel callout">
        <div className="call-icon">
          <ScanLine />
        </div>
        <div>
          <b>Ready to analyse a satellite image?</b>
          <p>
            Upload a GeoTIFF, choose its RGB band indexes and inspect the
            predicted thin-cloud mask.
          </p>
        </div>
        <Link className="btn primary" to="/segmentation">
          Open segmentation <ArrowRight size={16} />
        </Link>
      </section>
    </>
  );
}
function Stat({ icon: Icon, label, value, detail }) {
  return (
    <div className="stat">
      <div className="stat-icon">
        <Icon size={19} />
      </div>
      <small>{label}</small>
      <strong>{value}</strong>
      <span>{detail}</span>
    </div>
  );
}
