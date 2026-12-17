import React from "react";
import {
  Satellite,
  Layers,
  BrainCircuit,
  MapPinned,
  FileText,
} from "lucide-react";
const stages = [
  [
    "Input data",
    "Sentinel-2 RGB channels B04, B03 and B02 are used as model input.",
  ],
  [
    "Preprocessing",
    "The notebook scales digital numbers by 10,000, clips reflectance to [0,1], resizes to 256 × 256 and converts target label 2 to the positive thin-cloud class.",
  ],
  [
    "CNN model",
    "A compact U-Net-style convolutional encoder-decoder predicts a probability for each pixel.",
  ],
  [
    "Geographic evaluation",
    "ROI-grouped training, validation and test subsets are used to reduce geographic leakage between splits.",
  ],
];
export default function About() {
  return (
    <>
      <div className="page-intro">
        <div className="eyebrow">PROJECT DOCUMENTATION</div>
        <h1>About the research</h1>
        <p>
          Thin Cloud Segmentation Across Geographic Regions — a
          pattern-recognition study using Sentinel-2 satellite imagery.
        </p>
      </div>
      <section className="panel research-intro">
        <div className="research-icon">
          <Satellite />
        </div>
        <div>
          <div className="eyebrow">RESEARCH OBJECTIVE</div>
          <h2>Recognising thin-cloud pixels across regions</h2>
          <p>
            This project investigates whether a CNN can distinguish thin-cloud
            pixels from other labelled pixels in Sentinel-2 imagery and how
            performance behaves on geographically separated regions.
          </p>
        </div>
      </section>
      <div className="section-title">
        <div>
          <div className="eyebrow">METHODOLOGY</div>
          <h2>Experimental pipeline</h2>
        </div>
      </div>
      <div className="method-list">
        {stages.map(([title, desc], i) => (
          <div className="method" key={title}>
            <b>0{i + 1}</b>
            <div>
              <strong>{title}</strong>
              <p>{desc}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="two-col">
        <section className="panel">
          <div className="panel-head">
            <h3>Dataset</h3>
            <Layers className="muted-icon" />
          </div>
          <p>
            CloudSEN12+ high-quality p509 subset. Original labels: 0 clear, 1
            thick cloud, 2 thin cloud, 3 cloud shadow. Web inference is
            configured for binary thin-cloud prediction.
          </p>
        </section>
        <section className="panel">
          <div className="panel-head">
            <h3>Model design</h3>
            <BrainCircuit className="muted-icon" />
          </div>
          <p>
            Convolution and pooling layers encode spatial features; upsampling
            and skip connections recover spatial detail. A sigmoid output
            estimates thin-cloud probability per pixel.
          </p>
        </section>
      </div>
      <section className="panel citation">
        <FileText />
        <div>
          <b>Research reference</b>
          <p>
            Aybar et al. (2022). CloudSEN12, <i>Scientific Data</i>, 9, 782.
          </p>
          <a
            href="https://doi.org/10.1038/s41597-022-01878-2"
            target="_blank"
            rel="noreferrer"
          >
            Open publication ↗
          </a>
        </div>
      </section>
    </>
  );
}
