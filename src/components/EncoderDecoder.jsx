import React, { useState } from "react";
import { encodeMessage, decodeMessage, isValidPNG } from "../utils/pngTools.js";

export default function EncoderDecoder({ fileBuffer }) {
  const [chunkType, setChunkType] = useState("ZTXT");
  const [message, setMessage] = useState("");
  const [decoded, setDecoded] = useState([]);

  const handleEncode = () => {
    try {
      if (!fileBuffer) return alert("No PNG loaded");
      if (!isValidPNG(fileBuffer)) return alert("Invalid PNG file");
      if (chunkType.length !== 4) return alert("Chunk type must be 4 letters");

      const encodedBuffer = encodeMessage(fileBuffer, chunkType, message);

      const blob = new Blob([encodedBuffer], { type: "image/png" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "encoded.png";
      a.click();
    } catch (err) {
      console.error(err);
      alert(err.message);
    }
  };

  const handleDecode = () => {
    try {
      if (!fileBuffer) return alert("No PNG loaded");
      if (!isValidPNG(fileBuffer)) return alert("Invalid PNG file");
      if (chunkType.length !== 4) return alert("Chunk type must be 4 letters");

      const messages = decodeMessage(fileBuffer, chunkType);
      if (!messages.length) return setDecoded([{ text: "No message found." }]);
      setDecoded(messages);
    } catch (err) {
      console.error(err);
      alert(err.message);
    }
  };

  return (
    <div className="encoder-box">
      <h2>PNG Secret Encoder/Decoder</h2>

      <label>Chunk Type (4 letters)</label>
      <input
        type="text"
        maxLength={4}
        value={chunkType}
        onChange={(e) => setChunkType(e.target.value.toUpperCase())}
      />

      <label>Message to Encode</label>
      <textarea
        placeholder="Type your secret message"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />

      <div className="buttons">
        <button onClick={handleEncode}>Encode Message</button>
        <button onClick={handleDecode} className="outline">
          Decode Message
        </button>
      </div>

      <div className="decode-output">
        {decoded.map((d, i) => (
          <pre key={i}>
            <strong>[{chunkType} #{i + 1}]</strong> {d.text}
          </pre>
        ))}
      </div>
    </div>
  );
}
