import React from 'react';

const FingerprintCapture = ({ 
  template, 
  isCapturing, 
  onCapture, 
  fingerImage, 
  nfiqValue 
}) => {
  return (
    <div className="pt-4 border-t border-gray-200">
      <div className="flex items-center justify-between mb-2">
        <label className="block text-gray-700 font-semibold">Fingerprint Template *</label>
        {template && (
          <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full font-medium">
            Captured
          </span>
        )}
      </div>

      <button
        type="button"
        onClick={onCapture}
        disabled={isCapturing}
        className={`w-full flex items-center justify-center py-4 px-6 rounded-xl border-2 border-dashed ${
          template
            ? "border-green-500 bg-green-50"
            : "border-indigo-300 hover:border-indigo-500"
        } transition-all duration-300 ${
          isCapturing ? "opacity-75 cursor-not-allowed" : ""
        }`}
      >
        <div className="text-center">
          <div className="flex justify-center mb-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className={`h-10 w-10 ${
                template ? "text-green-600" : "text-indigo-600"
              }`}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A13.916 13.916 0 008 11a4 4 0 118 0c0 1.017-.07 2.019-.203 3m-2.118 6.844A21.88 21.88 0 0015.171 17m3.839 1.132c.645-2.266.99-4.659.99-7.132A8 8 0 008 4.07M3 15.364c.64-1.319 1-2.8 1-4.364 0-1.457.39-2.823 1.07-4"
              />
            </svg>
          </div>
          <span className={`font-semibold ${
            template ? "text-green-700" : "text-indigo-700"
          }`}>
            {template
              ? "Fingerprint Captured"
              : isCapturing
                ? "Scanning..."
                : "Click to Scan Fingerprint"}
          </span>
        </div>
      </button>

      {fingerImage && (
        <div className="flex flex-col items-center mt-4">
          <img
            src={`data:image/bmp;base64,${fingerImage}`}
            alt="Fingerprint"
            className="w-28 h-28 border border-gray-300 rounded-lg shadow-md object-contain bg-white"
          />
          <div className="mt-2 text-sm font-medium text-gray-700">
            NFIQ 2.0: <span className="font-semibold">{nfiqValue}</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default FingerprintCapture;