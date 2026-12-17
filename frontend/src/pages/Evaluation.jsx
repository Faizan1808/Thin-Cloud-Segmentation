import React from "react";
import { useEffect, useState } from "react";
import {
  Activity,
  ShieldCheck,
  Target,
  Crosshair,
  RefreshCw,
  Info,
} from "lucide-react";
import { getEvaluation } from "../api";
export default function Evaluation() {
  const [data, setData] = useState(null),
    [error, setError] = useState(""),
    [loading, setLoading] = useState(true);
  async function load() {
    setLoading(true);
    try {
      setData(await getEvaluation());
      setError("");
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => {
    load();
  }, []);
  const m = data?.metrics || {};
  const cards = [
    ["Pixel accuracy", m.pixel_accuracy, ShieldCheck],
    ["Macro-F1", m.macro_f1, Activity],
    ["Thin-cloud precision", m.thin_cloud_precision, Target],
    ["Thin-cloud recall", m.thin_cloud_recall, Crosshair],
    ["Thin-cloud IoU", m.thin_cloud_iou, Target],
    ["Thin-cloud Dice", m.thin_cloud_dice, Activity],
  ];
  const fmt = (v) => (typeof v === "number" ? `${(v * 100).toFixed(2)}%` : "—");
  return (
    <>
      <div className="page-intro">
        <div className="eyebrow">HELD-OUT TEST RESULTS</div>
        <h1>Model evaluation</h1>
        <p>
          Metrics from the geographically held-out test set. Values must come
          from the executed Kaggle evaluation notebook.
        </p>
      </div>
      {loading ? (
        <div className="panel empty-result">
          <RefreshCw className="spin" />
          Loading…
        </div>
      ) : error ? (
        <div className="error">
          <Info />
          {error}
        </div>
      ) : !data?.available ? (
        <div className="panel empty-result">
          <Activity size={32} />
          <b>Measured results not uploaded</b>
          <p>{data?.message}</p>
          <code>backend/evaluation_metrics.json</code>
          <button className="btn secondary" onClick={load}>
            Check again
          </button>
        </div>
      ) : (
        <>
          <div className="success">
            {" "}
            <ShieldCheck /> Measured research evaluation · {m.dataset}
          </div>
          <div className="stats eval-stats">
            {cards.map(([label, value, Icon]) => (
              <div className="stat" key={label}>
                <div className="stat-icon">
                  <Icon size={19} />
                </div>
                <small>{label}</small>
                <strong>{fmt(value)}</strong>
                <span>Held-out test set</span>
              </div>
            ))}
          </div>
          {m.confusion_matrix?.values && (
            <section className="panel">
              <h3>Pixel-level confusion matrix</h3>
              <div className="matrix">
                <span />
                <span>Predicted other</span>
                <span>Predicted thin cloud</span>
                <b>True other</b>
                <strong>{m.confusion_matrix.values[0][0] ?? "—"}</strong>
                <strong>{m.confusion_matrix.values[0][1] ?? "—"}</strong>
                <b>True thin cloud</b>
                <strong>{m.confusion_matrix.values[1][0] ?? "—"}</strong>
                <strong>{m.confusion_matrix.values[1][1] ?? "—"}</strong>
              </div>
            </section>
          )}
        </>
      )}
    </>
  );
}
