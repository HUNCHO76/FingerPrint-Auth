import React from 'react';

const DeviceInfoPanel = ({ deviceStatus, deviceInfo }) => {
  return (
    <div className="px-8 pb-4">
      <div
        className={`text-sm mt-2 font-semibold ${
          deviceStatus.includes('ErrorCode: 0')
            ? 'text-green-600'
            : deviceStatus.includes('ErrorCode:') && !deviceStatus.includes('ErrorCode: 0')
              ? 'text-red-600'
              : 'text-yellow-600'
        }`}
      >
        {deviceStatus}
      </div>
      <div className="grid grid-cols-2 gap-x-4 gap-y-1 mt-2 text-xs text-gray-600">
        <div><span className="font-semibold">Serial No:</span> {deviceInfo.SerialNo}</div>
        <div><span className="font-semibold">Firmware:</span> {deviceInfo.Firmware}</div>
        <div><span className="font-semibold">Make:</span> {deviceInfo.Make}</div>
        <div><span className="font-semibold">Model:</span> {deviceInfo.Model}</div>
        <div><span className="font-semibold">Width:</span> {deviceInfo.Width}</div>
        <div><span className="font-semibold">Height:</span> {deviceInfo.Height}</div>
      </div>
    </div>
  );
};

export default DeviceInfoPanel;