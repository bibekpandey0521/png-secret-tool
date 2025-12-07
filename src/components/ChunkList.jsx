import React from "react";

export default function ChunkList({ chunks }) {
  return (
    <div className="chunk-list">
      <h3>Detected PNG Chunks</h3>
      <ul>
        {chunks.map((c, idx) => (
          <li key={idx}>
            <strong>{c.name}</strong> — {c.data.length} bytes
          </li>
        ))}
      </ul>
    </div>
  );
}
