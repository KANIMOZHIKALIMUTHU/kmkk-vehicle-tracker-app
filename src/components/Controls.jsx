// src/components/Controls.jsx
import React from "react";

const Controls = ({
  currentPosition,
  isPlaying,
  onPlayPause,
  onReset,
  elapsed,
  speed
}) => (
  <div className="absolute top-4 right-4 z-10 p-4 bg-white/95 shadow-lg rounded-lg w-full max-w-xs">
    <h2 className="text-lg font-bold mb-3">Vehicle Status</h2>
    <div className="space-y-1 text-sm">
      <p>
        Coordinate: <span className="font-mono text-blue-600">{currentPosition.lat?.toFixed(6)}, {currentPosition.lng?.toFixed(6)}</span>
      </p>
      <p>
        Timestamp:
        <span className="font-medium text-gray-700">
          {" "}{currentPosition.timestamp ? new Date(currentPosition.timestamp).toLocaleTimeString() : 'N/A'}
        </span>
      </p>
      <p>
        Speed:
        <span className="font-medium text-gray-700"> {speed} km/h</span>
      </p>
      <p>
        Elapsed:
        <span className="font-medium text-gray-700"> {elapsed}</span>
      </p>
    </div>
    <div className="mt-4 flex gap-2">
      <button
        onClick={onPlayPause}
        className={`flex-1 px-4 py-2 text-white font-semibold rounded-lg transition ${isPlaying ? "bg-red-500" : "bg-green-500"}`}
      >
        {isPlaying ? "Pause" : "Play"}
      </button>
      <button
        onClick={onReset}
        className="px-4 py-2 bg-gray-200 text-gray-800 font-semibold rounded-lg hover:bg-gray-300 transition"
      >
        Reset
      </button>
    </div>
  </div>
);

export default Controls;
