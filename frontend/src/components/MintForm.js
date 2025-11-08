import React, { useState } from 'react';
import { ethers } from 'ethers';
import CheckoutFlow from './CheckoutFlow';
import Web3IdentityDisclaimer from './Web3IdentityDisclaimer';

const MintForm = ({ onMint, isLoading }) => {
  const [formData, setFormData] = useState({
    certificateType: 'K',
    recipientName: '',
    recipientAddress: '',
    issuerName: 'CertSig Elite',
    courseName: '',
    completionDate: new Date().toISOString().split('T')[0],
    grade: '',
    description: '',
    web3Domain: false,
    domainName: ''
  });

  const [errors, setErrors] = useState({});
  const [showCheckout, setShowCheckout] = useState(false);

  const certificateTypes = {
    K: { name: 'Knowledge Certificate', price: '0.01', description: 'Basic knowledge certification' },
    H: { name: 'Honor Certificate', price: '0.05', description: 'Advanced honor certification' },
    E: { name: 'Elite Certificate', price: '0.1', description: 'Premium elite certification' },
    L: { name: 'Legacy Certificate', price: '0.25', description: 'Ultimate legacy certification' }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.recipientName.trim()) {
      newErrors.recipientName = 'Recipient name is required';
    }

    if (!formData.recipientAddress.trim()) {
      newErrors.recipientAddress = 'Recipient address is required';
    } else if (!ethers.utils.isAddress(formData.recipientAddress)) {
      newErrors.recipientAddress = 'Invalid Ethereum address';
    }

    if (!formData.courseName.trim()) {
      newErrors.courseName = 'Course name is required';
    }

    if (formData.web3Domain) {
      if (!formData.domainName.trim()) {
        newErrors.domainName = 'Domain name is required for Web3 identity';
      } else if (!/^[a-zA-Z0-9-]+$/.test(formData.domainName)) {
        newErrors.domainName = 'Domain name can only contain letters, numbers, and hyphens';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    // Show checkout flow
    setShowCheckout(true);
  };

  const handleCheckoutComplete = async (paymentResult) => {
    setShowCheckout(false);

    if (paymentResult.success) {
      try {
        await onMint({
          ...formData,
          paymentInfo: paymentResult
        });
      } catch (error) {
        console.error('Minting failed:', error);
      }
    }
  };

  const selectedType = certificateTypes[formData.certificateType];
  const totalPrice = formData.web3Domain ?
    (parseFloat(selectedType.price) + 49).toFixed(2) :
    selectedType.price;

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-lg p-8">
      <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
        Mint Certificate NFT
      </h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Certificate Type Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Certificate Type
          </label>
          <select
            name="certificateType"
            value={formData.certificateType}
            onChange={handleInputChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
          >
            {Object.entries(certificateTypes).map(([key, type]) => (
              <option key={key} value={key}>
                {type.name} - {type.price} MATIC
              </option>
            ))}
          </select>
          <p className="text-sm text-gray-600 mt-1">
            {selectedType.description}
          </p>
        </div>

        {/* Recipient Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Recipient Name *
            </label>
            <input
              type="text"
              name="recipientName"
              value={formData.recipientName}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
              placeholder="John Doe"
            />
            {errors.recipientName && (
              <p className="text-red-500 text-sm mt-1">{errors.recipientName}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Recipient Address *
            </label>
            <input
              type="text"
              name="recipientAddress"
              value={formData.recipientAddress}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
              placeholder="0x..."
            />
            {errors.recipientAddress && (
              <p className="text-red-500 text-sm mt-1">{errors.recipientAddress}</p>
            )}
          </div>
        </div>

        {/* Course Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Course Name *
            </label>
            <input
              type="text"
              name="courseName"
              value={formData.courseName}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
              placeholder="Advanced Blockchain Development"
            />
            {errors.courseName && (
              <p className="text-red-500 text-sm mt-1">{errors.courseName}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Grade
            </label>
            <input
              type="text"
              name="grade"
              value={formData.grade}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
              placeholder="A+"
            />
          </div>
        </div>

        {/* Completion Date */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Completion Date
          </label>
          <input
            type="date"
            name="completionDate"
            value={formData.completionDate}
            onChange={handleInputChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
          />
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Description
          </label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleInputChange}
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
            placeholder="Certificate description and achievements..."
          />
        </div>

        {/* Web3 Identity Upgrade */}
        <div className="bg-gradient-to-r from-amber-50 to-yellow-50 border border-amber-200 rounded-lg p-6">
          <div className="flex items-start space-x-3">
            <input
              type="checkbox"
              name="web3Domain"
              checked={formData.web3Domain}
              onChange={handleInputChange}
              className="mt-1 h-4 w-4 text-red-600 focus:ring-red-500 border-gray-300 rounded"
            />
            <div className="flex-1">
              <label className="text-lg font-semibold text-gray-800 cursor-pointer">
                🔐 Add Your Permanent Web3 Identity
              </label>
              <p className="text-gray-600 mt-1">
                Get: <strong>yourname.certsig.crypto</strong>
              </p>
              <ul className="text-sm text-gray-600 mt-2 space-y-1">
                <li>• Permanently tied to your NFT</li>
                <li>• Proves you're the real issuer</li>
                <li>• No renewals. No middlemen.</li>
              </ul>
              <p className="text-amber-700 font-medium mt-3">
                One-time $49 <span className="text-sm text-gray-500">(recommended for professionals)</span>
              </p>

              {formData.web3Domain && (
                <div className="mt-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Choose Your Domain Name
                  </label>
                  <div className="flex">
                    <input
                      type="text"
                      name="domainName"
                      value={formData.domainName}
                      onChange={handleInputChange}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-l-md focus:outline-none focus:ring-2 focus:ring-red-500"
                      placeholder="yourname"
                    />
                    <span className="inline-flex items-center px-3 py-2 border border-l-0 border-gray-300 bg-gray-50 text-gray-500 text-sm rounded-r-md">
                      .certsig.crypto
                    </span>
                  </div>
                  {errors.domainName && (
                    <p className="text-red-500 text-sm mt-1">{errors.domainName}</p>
                  )}
                </div>
              )}
            </div>
          </div>

          <div className="mt-4 text-xs text-gray-500 bg-white bg-opacity-50 p-3 rounded">
            <strong>Optional upgrade</strong> – This gives you a permanent blockchain identity.
            CertSig manages setup through Unstoppable Domains. Gas fees and renewals are included.
          </div>
        </div>

        {/* Web3 Identity Disclaimer */}
        {formData.web3Domain && (
          <Web3IdentityDisclaimer />
        )}

        {/* Price Summary */}
        <div className="bg-gray-50 rounded-lg p-4">
          <div className="flex justify-between items-center">
            <span className="text-lg font-medium">Total Price:</span>
            <span className="text-2xl font-bold text-red-600">
              {totalPrice} {formData.web3Domain ? 'USD' : 'MATIC'}
            </span>
          </div>
          <p className="text-sm text-gray-600 mt-1">
            Certificate: {selectedType.price} MATIC
            {formData.web3Domain && ' + Web3 Identity: $49 USD'}
          </p>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-red-600 hover:bg-red-700 disabled:bg-gray-400 text-white font-bold py-3 px-6 rounded-lg transition-colors text-lg"
        >
          {isLoading ? 'Processing...' : `Proceed to Checkout - ${totalPrice} ${formData.web3Domain ? 'USD' : 'MATIC'}`}
        </button>
      </form>

      {/* Checkout Flow Modal */}
      <CheckoutFlow
        isOpen={showCheckout}
        onClose={() => setShowCheckout(false)}
        mintData={formData}
        onComplete={handleCheckoutComplete}
      />
    </div>
  );
};

export default MintForm;