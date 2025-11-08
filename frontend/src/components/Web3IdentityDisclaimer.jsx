import React from 'react';

const Web3IdentityDisclaimer = ({ isVisible = true }) => {
  if (!isVisible) return null;

  return (
    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-4">
      <div className="flex items-start">
        <div className="flex-shrink-0">
          <svg className="h-5 w-5 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
          </svg>
        </div>
        <div className="ml-3">
          <h3 className="text-sm font-medium text-blue-800">
            Web3 Identity Upgrade - Powered by Unstoppable Domains
          </h3>
          <div className="mt-2 text-sm text-blue-700">
            <p className="mb-2">
              <strong>What is Web3 Identity?</strong> Your certificate gets a permanent, human-readable domain name
              (e.g., johnsmith.certsig.crypto) that permanently links to your NFT certificate on the blockchain.
            </p>

            <p className="mb-2">
              <strong>Benefits:</strong>
            </p>
            <ul className="list-disc list-inside mb-2 ml-4">
              <li>Permanent blockchain identity that never expires</li>
              <li>Easy sharing: johnsmith.certsig.crypto instead of complex wallet addresses</li>
              <li>Verified ownership and authenticity</li>
              <li>Integration with Web3 ecosystem (wallets, dApps, DeFi)</li>
            </ul>

            <p className="mb-2">
              <strong>Important Terms:</strong>
            </p>
            <ul className="list-disc list-inside mb-2 ml-4">
              <li>Domain registration is handled by Unstoppable Domains</li>
              <li>Domain ownership is permanent and cannot be revoked</li>
              <li>You maintain full control of your domain and can transfer it anytime</li>
              <li>Domain renewal fees may apply for advanced features (optional)</li>
            </ul>

            <p className="mb-2">
              <strong>Privacy & Security:</strong> Your domain will publicly display your certificate information
              and ownership. Unstoppable Domains complies with GDPR and blockchain privacy standards.
            </p>

            <p className="text-xs text-blue-600 mt-3">
              By selecting Web3 Identity, you agree to Unstoppable Domains' Terms of Service and acknowledge
              that domain registration is final and permanent. CertSig Elite acts as a reseller partner only.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Web3IdentityDisclaimer;