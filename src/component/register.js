import React, { useState, useEffect } from 'react';
import axios from 'axios';
import PersonalInfoForm from './PersonalInfoForm';
import FingerprintCapture from './FingerprintCapture';
import DeviceInfoPanel from './DeviceInfoPanel';
import CaptureSettings from './CaptureSetting';
import {
  MorFinEnrollGetConnectedDevice,
  CaptureFinger,
  GetMorFinEnrollInfo
} from "../services/mantra";

const BiometricRegister = () => {
  // Personal information states
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    gender: 'male',
    dob: '',
    email: '',
    phone: ''
  });
  
  // Biometric states
  const [template, setTemplate] = useState('');
  const [status, setStatus] = useState({ type: '', message: '' });
  const [isCapturing, setIsCapturing] = useState(false);
  const [loading, setLoading] = useState(false);
  
  // Device information states
  const [deviceInfo, setDeviceInfo] = useState({
    SerialNo: '',
    Firmware: '',
    Make: '',
    Model: '',
    Width: '',
    Height: ''
  });
  const [deviceStatus, setDeviceStatus] = useState('');
  const [isGettingInfo, setIsGettingInfo] = useState(false);
  const [slap, setSlap] = useState(2);
  const [timeout, setTimeoutVal] = useState(50);
  const [nfiqQuality, setNfiqQuality] = useState(30);
  
  const defaultFingerPosition = {
    LEFT_LITTLE: false,
    LEFT_RING: false,
    LEFT_MIDDLE: false,
    LEFT_INDEX: false,
    RIGHT_INDEX: false,
    RIGHT_MIDDLE: false,
    RIGHT_RING: false,
    RIGHT_LITTLE: false,
    LEFT_THUMB: false,
    RIGHT_THUMB: false
  };
  
  const [fingerPosition] = useState(defaultFingerPosition);
  const [fingerImage, setFingerImage] = useState('');
  const [nfiqValue, setNfiqValue] = useState('');

  // Auto-init: check device on mount
  useEffect(() => {
    async function initDevice() {
      setIsGettingInfo(true);
      setDeviceInfo({
        SerialNo: '',
        Firmware: '',
        Make: '',
        Model: '',
        Width: '',
        Height: ''
      });
      setDeviceStatus('');

      try {
        const res = await GetMorFinEnrollInfo();
        if (res.httpStatus) {
          setDeviceStatus(`ErrorCode: ${res.data.ErrorCode} ErrorDescription: ${res.data.ErrorDescription}`);
          if (res.data.ErrorCode === "0" && res.data.DeviceInfo) {
            setDeviceInfo({
              SerialNo: res.data.DeviceInfo.SerialNo || '',
              Firmware: res.data.DeviceInfo.Firmware || '',
              Make: res.data.DeviceInfo.Make || '',
              Model: res.data.DeviceInfo.Model || '',
              Width: res.data.DeviceInfo.Width || '',
              Height: res.data.DeviceInfo.Height || ''
            });
          }
        } else {
          setDeviceStatus(res.err || 'Device info error');
        }
      } catch (e) {
        setDeviceStatus('Device info error');
      }
      setIsGettingInfo(false);
    }

    initDevice();
  }, []);

  const handleCapture = async () => {
    setIsCapturing(true);
    setStatus({ type: '', message: '' });

    // 1. Check if device is connected
    const deviceRes = await MorFinEnrollGetConnectedDevice();
    if (!deviceRes.httpStatus) {
      setStatus({ type: 'error', message: deviceRes.err || 'Fingerprint device not connected' });
      setIsCapturing(false);
      return;
    }

    // 2. Capture fingerprint
    const captureRes = await CaptureFinger(timeout, slap, fingerPosition, nfiqQuality);
    if (!captureRes.httpStatus) {
      setStatus({ type: 'error', message: captureRes.err || 'Failed to capture fingerprint' });
      setIsCapturing(false);
      return;
    }

    // 3. Extract template and image
    let templateData = '';
    let imageData = '';
    let nfiq = '';
    if (
      captureRes.data &&
      captureRes.data.CaptureData &&
      captureRes.data.CaptureData.CapturedFingers &&
      captureRes.data.CaptureData.CapturedFingers.length > 0
    ) {
      templateData = captureRes.data.CaptureData.CapturedFingers[0].TemplateBase64 || '';
      imageData = captureRes.data.CaptureData.CapturedFingers[0].FingerBitmapStr || '';
      nfiq = captureRes.data.CaptureData.CapturedFingers[0].NFIQ || '';
    }
    
    if (!templateData) {
      setStatus({ type: 'error', message: 'No fingerprint template received' });
      setIsCapturing(false);
      return;
    }

    setTemplate(templateData);
    setFingerImage(imageData);
    setNfiqValue(nfiq);
    setStatus({ type: 'success', message: 'Fingerprint captured successfully' });
    setIsCapturing(false);
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: '', message: '' });

    // In a real application, you would get this from authentication context
    const adminId = localStorage.getItem('admin_id') || 'default_admin_id';

    try {
      const response = await axios.post('http://localhost:8000/api/members/register', {
        ...formData,
        fingerprint_template: template,
        admin_id: adminId,
      });

      if (response.status === 201) {
        setStatus({ type: 'success', message: 'Registration successful!' });
        // Reset form after successful registration
        setFormData({
          firstName: '',
          lastName: '',
          gender: 'male',
          dob: '',
          email: '',
          phone: ''
        });
        setTemplate('');
        setFingerImage('');
      } else {
        setStatus({ type: 'error', message: response.data.message || 'Registration failed.' });
      }
    } catch (error) {
      let errorMessage = 'Server error.';
      if (error.response) {
        // Handle validation errors
        if (error.response.status === 422 && error.response.data.errors) {
          const errors = Object.values(error.response.data.errors).flat();
          errorMessage = errors.join(', ');
        } else {
          errorMessage = error.response.data.message || errorMessage;
        }
      }
      setStatus({ type: 'error', message: errorMessage });
    }
    setLoading(false);
  };

  const isFormValid = () => {
    return (
      formData.firstName &&
      formData.lastName &&
      formData.email &&
      formData.dob &&
      template
    );
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 via-indigo-100 to-cyan-100 p-4">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden border border-blue-100">
        <div className="bg-gradient-to-r from-indigo-700 via-blue-600 to-cyan-500 p-8 text-center">
          <h1 className="text-3xl font-extrabold text-white tracking-tight">Member Biometric Registration</h1>
          <p className="text-indigo-200 mt-2 text-base">Secure member registration with fingerprint authentication</p>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          <PersonalInfoForm formData={formData} onChange={handleFormChange} />
          
          <FingerprintCapture 
            template={template}
            isCapturing={isCapturing}
            onCapture={handleCapture}
            fingerImage={fingerImage}
            nfiqValue={nfiqValue}
          />
          
          <CaptureSettings 
            slap={slap}
            timeout={timeout}
            nfiqQuality={nfiqQuality}
            onSlapChange={setSlap}
            onTimeoutChange={setTimeoutVal}
            onNfiqChange={setNfiqQuality}
          />

          {status.message && (
            <div className={`rounded-lg p-4 text-center font-medium ${
              status.type === 'success'
                ? 'bg-green-100 text-green-800 border border-green-200'
                : status.type === 'error'
                  ? 'bg-red-100 text-red-800 border border-red-200'
                  : 'bg-blue-100 text-blue-800 border border-blue-200'
            }`}>
              {status.message}
            </div>
          )}

          <button
            type="submit"
            disabled={isCapturing || !isFormValid()}
            className={`w-full py-3 px-4 rounded-lg text-white font-semibold shadow-lg ${
              isCapturing || !isFormValid()
                ? 'bg-gray-400 cursor-not-allowed'
                : 'bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-700 hover:to-cyan-700'
            } transition duration-300 mt-6`}
          >
            {loading ? "Registering Member..." : "Complete Registration"}
          </button>
        </form>

        <DeviceInfoPanel 
          deviceStatus={deviceStatus}
          deviceInfo={deviceInfo}
        />

        <div className="bg-gray-50 px-8 py-5 text-center border-t border-gray-100">
          <p className="text-gray-600 text-sm">
            Already registered?
            <a href="/login" className="text-indigo-600 font-semibold ml-1 hover:underline transition">
              Login with fingerprint
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default BiometricRegister;