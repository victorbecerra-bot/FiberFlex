import React, { useState } from "react";

function parseFtIn(value: string): number {
  const match = value.match(/(\d+)'(?:\s*(\d+)")?/);
  if (!match) return 0;
  const ft = parseInt(match[1], 10);
  const inches = match[2] ? parseInt(match[2], 10) : 0;
  return ft + inches / 12;
}

function toFtIn(value: number): string {
  const ft = Math.floor(value);
  const inches = Math.round((value - ft) * 12);
  return `${ft}' ${inches}"`;
}

export default function FiberFlex() {
  const [critical, setCritical] = useState("40'0\"");
  const [currentFiber, setCurrentFiber] = useState("36'0\"");
  const [currentMidspan, setCurrentMidspan] = useState("35'0\"");

  const clearanceOffset = 40 / 12; // 40 inches = 3.33 ft
  const criticalHeight = parseFtIn(critical);
  const newFiberHeight = criticalHeight - clearanceOffset;
  const spanChange = parseFtIn(currentFiber) - newFiberHeight;
  const proposedMidspan = parseFtIn(currentMidspan) - spanChange;

  // For sag drawing (normalize height values)
  const poleHeight = 50; // max height baseline
  const y1 = poleHeight - newFiberHeight; // attachment point
  const yMid = poleHeight - proposedMidspan;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-indigo-800 to-purple-800 text-white font-sans">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4 bg-gradient-to-r from-blue-800 to-indigo-900 shadow-lg">
        <div className="flex items-center space-x-3">
          <div className="bg-gradient-to-r from-pink-400 to-yellow-400 p-2 rounded-full shadow-md text-2xl">
            📡
          </div>
          <h1 className="text-3xl font-bold tracking-wide">FiberFlex</h1>
        </div>
        <span className="italic text-blue-200">Quick Sag Calculator</span>
      </header>

      {/* Main Card */}
      <main className="max-w-4xl mx-auto mt-8 bg-white text-gray-900 rounded-2xl shadow-2xl p-8">
        <h2 className="text-2xl font-semibold text-indigo-700 mb-2 flex items-center">
          <span className="mr-2">🔧</span> Fiber Sag Calculator
        </h2>
        <p className="mb-6 text-gray-600">
          Enter your measurements to calculate sag adjustments and ensure NESC
          compliance.
        </p>

        {/* Inputs */}
        <div className="grid grid-cols-2 gap-6 mb-8">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              ⚡ Lowest Critical Power
            </label>
            <input
              value={critical}
              onChange={(e) => setCritical(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              🧵 Current Fiber Height
            </label>
            <input
              value={currentFiber}
              onChange={(e) => setCurrentFiber(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              📐 Current Midspan
            </label>
            <input
              value={currentMidspan}
              onChange={(e) => setCurrentMidspan(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              🎯 Proposed Fiber Height
            </label>
            <input
              value={toFtIn(newFiberHeight)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 bg-gray-100 text-gray-600"
              disabled
            />
          </div>
        </div>

        {/* Results */}
        <div className="bg-gradient-to-r from-indigo-50 to-blue-100 border border-indigo-200 rounded-lg p-6 shadow-inner mb-8">
          <h3 className="font-semibold text-indigo-700 mb-2 text-lg">
            📊 Results
          </h3>
          <p className="mb-2">
            <strong>New Fiber Attachment Height:</strong>{" "}
            {toFtIn(newFiberHeight)}
          </p>
          <p>
            <strong>Proposed Midspan:</strong> {toFtIn(proposedMidspan)}
          </p>
        </div>

        {/* SVG Graphic */}
        <div className="bg-gradient-to-b from-sky-100 to-blue-200 rounded-lg p-6 shadow-md">
          <h3 className="font-semibold text-indigo-700 mb-4">📉 Visual Sag</h3>
          <svg viewBox="0 0 400 200" className="w-full h-48">
            {/* Poles */}
            <rect x="50" y="20" width="10" height="160" fill="#444" />
            <rect x="340" y="20" width="10" height="160" fill="#444" />

            {/* Ground */}
            <rect x="0" y="180" width="400" height="20" fill="#4ade80" />

            {/* Cable (quadratic curve) */}
            <path
              d={`M55,${y1 + 40} Q200,${yMid + 60} 345,${y1 + 40}`}
              stroke="#1d4ed8"
              strokeWidth="4"
              fill="none"
            />

            {/* Labels */}
            <text x="40" y={y1 + 35} fill="black" fontSize="12">
              {toFtIn(newFiberHeight)}
            </text>
            <text x="180" y={yMid + 55} fill="black" fontSize="12">
              {toFtIn(proposedMidspan)}
            </text>
          </svg>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-12 py-6 text-center text-sm text-indigo-200 bg-indigo-950">
        © {new Date().getFullYear()} FiberFlex | Designed for line designers 🚀
      </footer>
    </div>
  );
}
