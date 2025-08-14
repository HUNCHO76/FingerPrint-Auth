import React from 'react';

const PersonalInfoForm = ({ formData, onChange }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div>
        <label className="block text-gray-700 mb-2 font-semibold">First Name *</label>
        <input
          type="text"
          name="firstName"
          value={formData.firstName}
          onChange={onChange}
          className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-400 focus:border-transparent bg-gray-50 transition"
          placeholder="John"
          required
        />
      </div>

      <div>
        <label className="block text-gray-700 mb-2 font-semibold">Last Name *</label>
        <input
          type="text"
          name="lastName"
          value={formData.lastName}
          onChange={onChange}
          className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-400 focus:border-transparent bg-gray-50 transition"
          placeholder="Doe"
          required
        />
      </div>

      <div>
        <label className="block text-gray-700 mb-2 font-semibold">Gender *</label>
        <select
          name="gender"
          value={formData.gender}
          onChange={onChange}
          className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-400 focus:border-transparent bg-gray-50 transition"
          required
        >
          <option value="male">Male</option>
          <option value="female">Female</option>
          <option value="other">Other</option>
        </select>
      </div>

      <div>
        <label className="block text-gray-700 mb-2 font-semibold">Date of Birth *</label>
        <input
          type="date"
          name="dob"
          value={formData.dob}
          onChange={onChange}
          className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-400 focus:border-transparent bg-gray-50 transition"
          required
          max={new Date().toISOString().split('T')[0]}
        />
      </div>

      <div>
        <label className="block text-gray-700 mb-2 font-semibold">Email *</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={onChange}
          className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-400 focus:border-transparent bg-gray-50 transition"
          placeholder="john@example.com"
          required
        />
      </div>

      <div>
        <label className="block text-gray-700 mb-2 font-semibold">Phone</label>
        <input
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={onChange}
          className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-400 focus:border-transparent bg-gray-50 transition"
          placeholder="+1234567890"
        />
      </div>
    </div>
  );
};

export default PersonalInfoForm;