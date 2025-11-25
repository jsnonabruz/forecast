import React from "react";

export default function TrainingStatus({ modelReady, trainingLog }) {
  return (
    <div style={{ marginBottom: 20 }}>
      <strong>Model Status:</strong> {modelReady ? "Ready ✅" : "Training..."}
      <div style={{ marginTop: 8, color: "#666" }}>{trainingLog}</div>
    </div>
  );
}
