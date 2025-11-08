import React from 'react';

const CertSigBadge = ({ size = 'md', className = '' }) => {
  const sizeClasses = {
    sm: 'w-16 h-16',
    md: 'w-24 h-24',
    lg: 'w-32 h-32'
  };

  return (
    <div className={`cert-sig-badge ${sizeClasses[size]} ${className}`}>
      <img
        src="/logos/elite-seal.svg"
        alt="Sealed by CertSig Elite"
        className="w-full h-full object-contain drop-shadow-lg hover:scale-105 transition-transform cursor-pointer"
        title="Authentic CertSig Elite Certificate"
      />
      <div className="text-center mt-2">
        <p className="text-xs text-gray-600 font-medium">Sealed by CertSig</p>
      </div>
    </div>
  );
};

export default CertSigBadge;