import React from 'react';

const MintSuccessScreen = ({ nftId, certificateUrl }) => {
  return (
    <div className="mint-success-screen flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-amber-50 to-yellow-100 p-8">
      <div className="seal-stamp relative mb-8">
        <img
          src="/logos/elite-seal.svg"
          alt="CertSig Elite Seal"
          className="w-64 h-64 drop-shadow-2xl animate-pulse"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-red-800 mb-2">CERTIFIED</h1>
            <p className="text-lg text-amber-800">Knowledge Preserved Forever</p>
          </div>
        </div>
      </div>

      <div className="text-center max-w-md">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">
          Your Elite Certificate NFT Has Been Minted!
        </h2>
        <p className="text-gray-600 mb-6">
          Token ID: <span className="font-mono bg-gray-100 px-2 py-1 rounded">{nftId}</span>
        </p>
        <div className="space-y-4">
          <a
            href={certificateUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-6 rounded-lg transition-colors"
          >
            View Certificate
          </a>
          <button
            onClick={() => window.location.reload()}
            className="block w-full bg-amber-600 hover:bg-amber-700 text-white font-bold py-3 px-6 rounded-lg transition-colors"
          >
            Mint Another
          </button>
        </div>
      </div>
    </div>
  );
};

export default MintSuccessScreen;