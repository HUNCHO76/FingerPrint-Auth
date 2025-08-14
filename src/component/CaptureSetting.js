import React from 'react';

const CaptureSettings = ({ 
  slap, 
  timeout, 
  nfiqQuality, 
  onSlapChange, 
  onTimeoutChange, 
  onNfiqChange 
}) => {
  return (
    <div className="grid grid-cols-3 gap-4 pt-2">
      <div>
        <label className="block text-gray-700 mb-1 font-semibold">Slap</label>
        <select
          value={slap}
          onChange={e => onSlapChange(Number(e.target.value))}
          className="w-full px-3 py-2 border border-gray-200 rounded-lg bg-gray-50 focus:ring-2 focus:ring-indigo-400 focus:border-transparent"
        >
          <option value={0}>Left Hand</option>
          <option value={1}>Right Hand</option>
          <option value={2}>Thumb</option>
        </select>
      </div>
      <div>
        <label className="block text-gray-700 mb-1 font-semibold">Timeout (s)</label>
        <input
          type="number"
          min={10}
          value={timeout}
          onChange={e => onTimeoutChange(Number(e.target.value))}
          className="w-full px-3 py-2 border border-gray-200 rounded-lg bg-gray-50 focus:ring-2 focus:ring-indigo-400 focus:border-transparent"
        />
      </div>
      <div>
        <label className="block text-gray-700 mb-1 font-semibold">NFIQ Quality</label>
        <input
          type="number"
          min={0}
          max={100}
          value={nfiqQuality}
          onChange={e => onNfiqChange(Number(e.target.value))}
          className="w-full px-3 py-2 border border-gray-200 rounded-lg bg-gray-50 focus:ring-2 focus:ring-indigo-400 focus:border-transparent"
        />
      </div>
    </div>
  );
};

export default CaptureSettings;