import React, { useState, useEffect } from 'react';
import { ethers } from 'ethers';

const CheckoutFlow = ({ isOpen, onClose, mintData, onComplete }) => {
  const [paymentMethod, setPaymentMethod] = useState('crypto');
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState('');
  const [txHash, setTxHash] = useState('');

  const DOMAIN_PRICE = 49; // $49 USD
  const CERTIFICATE_PRICES = {
    K: 0.01,
    H: 0.05,
    E: 0.1,
    L: 0.25
  };

  const totalPrice = CERTIFICATE_PRICES[mintData?.type] + (mintData?.web3Identity ? DOMAIN_PRICE : 0);

  const handleCryptoPayment = async () => {
    if (!window.ethereum) {
      setError('MetaMask not detected. Please install MetaMask to proceed.');
      return;
    }

    setIsProcessing(true);
    setError('');

    try {
      const provider = new ethers.providers.Web3Provider(window.ethereum);
      const signer = provider.getSigner();

      // For demo purposes, we'll simulate the payment
      // In production, this would integrate with a payment contract
      const tx = await signer.sendTransaction({
        to: process.env.REACT_APP_PAYMENT_WALLET || '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
        value: ethers.utils.parseEther('0.001') // Minimal test amount
      });

      setTxHash(tx.hash);
      await tx.wait();

      // Simulate successful payment
      setTimeout(() => {
        onComplete({
          success: true,
          paymentMethod: 'crypto',
          transactionHash: tx.hash,
          amount: totalPrice
        });
      }, 2000);

    } catch (err) {
      setError(err.message || 'Payment failed');
      setIsProcessing(false);
    }
  };

  const handleStripePayment = async () => {
    setIsProcessing(true);
    setError('');

    try {
      // In production, integrate with Stripe Elements
      // For demo, simulate payment processing
      setTimeout(() => {
        onComplete({
          success: true,
          paymentMethod: 'stripe',
          transactionId: `stripe_${Date.now()}`,
          amount: totalPrice
        });
      }, 3000);

    } catch (err) {
      setError('Payment processing failed');
      setIsProcessing(false);
    }
  };

  const handlePayment = () => {
    if (paymentMethod === 'crypto') {
      handleCryptoPayment();
    } else {
      handleStripePayment();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-8 max-w-md w-full mx-4">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Complete Your Purchase</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            ✕
          </button>
        </div>

        {/* Order Summary */}
        <div className="bg-gray-50 p-4 rounded-lg mb-6">
          <h3 className="font-semibold mb-3">Order Summary</h3>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span>{mintData?.type} Certificate NFT</span>
              <span>${CERTIFICATE_PRICES[mintData?.type]}</span>
            </div>
            {mintData?.web3Identity && (
              <div className="flex justify-between">
                <span>Web3 Identity Domain</span>
                <span>$49</span>
              </div>
            )}
            <hr className="my-2" />
            <div className="flex justify-between font-bold">
              <span>Total</span>
              <span>${totalPrice}</span>
            </div>
          </div>
        </div>

        {/* Payment Method Selection */}
        <div className="mb-6">
          <h3 className="font-semibold mb-3">Payment Method</h3>
          <div className="space-y-2">
            <label className="flex items-center">
              <input
                type="radio"
                value="crypto"
                checked={paymentMethod === 'crypto'}
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="mr-2"
              />
              <span>Crypto (ETH/MATIC)</span>
            </label>
            <label className="flex items-center">
              <input
                type="radio"
                value="stripe"
                checked={paymentMethod === 'stripe'}
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="mr-2"
              />
              <span>Credit Card (Stripe)</span>
            </label>
          </div>
        </div>

        {/* Error Display */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        {/* Processing Status */}
        {isProcessing && (
          <div className="bg-blue-50 border border-blue-200 text-blue-700 px-4 py-3 rounded mb-4">
            <div className="flex items-center">
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-700 mr-2"></div>
              Processing payment...
            </div>
            {txHash && (
              <div className="mt-2 text-sm">
                Transaction: {txHash.substring(0, 10)}...
              </div>
            )}
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex space-x-3">
          <button
            onClick={onClose}
            className="flex-1 bg-gray-200 text-gray-800 py-2 px-4 rounded hover:bg-gray-300"
            disabled={isProcessing}
          >
            Cancel
          </button>
          <button
            onClick={handlePayment}
            className="flex-1 bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 disabled:opacity-50"
            disabled={isProcessing}
          >
            {isProcessing ? 'Processing...' : `Pay $${totalPrice}`}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CheckoutFlow;