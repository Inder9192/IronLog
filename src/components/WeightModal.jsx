// src/components/WeightModal.jsx
import React, { useState, useEffect } from "react";

export default function WeightModal({ open, onSubmit, onClose }) {
  const [weight, setWeight] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setError("");
    const w = Number(weight);
    if (!weight || Number.isNaN(w) || w <= 0) {
      setError("Weight must be a positive number");
      return;
    }

    setLoading(true);
    try {
      await onSubmit(w);
      setWeight("");
    } catch (err) {
      console.error(err);
      setError("Failed to save weight");
    } finally {
      setLoading(false);
    }
  };

  // Hooks must run in the same order every render — keep effect before any early returns
  useEffect(() => {
    if (!open) return;
    function onKey(e) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm"
      onClick={onClose}
    >
      {/* prevent clicks on backdrop from reaching underlying elements */}
      <div
        className="w-full max-w-sm bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-sm p-8 text-gray-900 dark:text-gray-100"
        onClick={(e) => e.stopPropagation()}
        onMouseDown={(e) => e.stopPropagation()}
      >
        <h2 className="text-2xl font-medium mb-4 text-gray-900 dark:text-gray-100">Add Today's Weight</h2>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">Enter your current weight to track your progress.</p>
        <div className="mb-4">
          <label className="block text-sm text-gray-700 dark:text-gray-300 mb-1">Weight (kg)</label>
          <input
            type="number"
            step="0.1"
            value={weight}
            onChange={(e) => { setWeight(e.target.value); setError(""); }}
            autoFocus
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleSubmit();
            }}
            placeholder="e.g., 75.5"
            aria-label="Weight (kg)"
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-500"
          />
          {error && <div className="text-sm text-red-600 mt-1">{error}</div>}
        </div>
        <div className="flex justify-between items-center mt-4">
          <div>
            <button
              onClick={onClose}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded hover:bg-gray-50 dark:hover:bg-gray-700 disabled:opacity-60"
              disabled={loading}
            >
              Skip
            </button>
          </div>

          <div>
            <button
              onClick={handleSubmit}
              className="px-4 py-2 bg-black hover:bg-gray-800 dark:bg-indigo-600 dark:hover:bg-indigo-700 text-white rounded disabled:opacity-60"
              disabled={loading}
            >
              {loading ? "Saving..." : "Save"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
