import React from "react";

export default function DropZone({ onFile }) {
  const handleDrop = (e) => {
    e.preventDefault();
    if (e.dataTransfer.files[0]) onFile(e.dataTransfer.files[0]);
  };

  return (
    <div
      className="drop-zone"
      onDragOver={(e) => e.preventDefault()}
      onDrop={handleDrop}
    >
      Drag & Drop PNG here or click to upload
      <input
        type="file"
        accept="image/png"
        onChange={(e) => onFile(e.target.files[0])}
      />
    </div>
  );
}
