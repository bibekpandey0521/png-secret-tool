import React, { useState } from "react";
import DropZone from "./components/DropZone.jsx";
import ChunkList from "./components/ChunkList.jsx";
import EncoderDecoder from "./components/EncoderDecoder.jsx";
import { parsePNG, isValidPNG } from "./utils/pngTools.js";

export default function App() {
  const [buffer, setBuffer] = useState(null);
  const [chunks, setChunks] = useState([]);
  const [preview, setPreview] = useState(null);

  const handleFile = async (file) => {
    if (!file) return;

    // Only PNG files
    if (file.type !== "image/png") {
      alert("Please upload a valid PNG file.");
      return;
    }

    const arrayBuffer = await file.arrayBuffer();

    // Check PNG header
    if (!isValidPNG(arrayBuffer)) {
      alert("File is not a valid PNG (invalid header).");
      return;
    }

    setPreview(URL.createObjectURL(file));
    setBuffer(arrayBuffer);
    setChunks(parsePNG(arrayBuffer));
  };

  return (
    <div className="container">
      <h1 className="title">PNG Secret Tool</h1>
      <DropZone onFile={handleFile} />
      {preview && <img src={preview} className="preview" />}
      {chunks.length > 0 && <ChunkList chunks={chunks} />}
      {buffer && <EncoderDecoder fileBuffer={buffer} />}
    </div>
  );
}
