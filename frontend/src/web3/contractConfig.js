// Contract configuration for CertSig Elite NFT
import KnowledgeNFTABI from '../../shared/contracts/KnowledgeNFT_abi.json';

const contractConfig = {
  // Network configuration
  networks: {
    mainnet: {
      chainId: 1,
      name: 'Ethereum Mainnet',
      rpcUrl: process.env.REACT_APP_MAINNET_RPC_URL || 'https://mainnet.infura.io/v3/YOUR_INFURA_KEY',
      blockExplorer: 'https://etherscan.io'
    },
    polygon: {
      chainId: 137,
      name: 'Polygon Mainnet',
      rpcUrl: process.env.REACT_APP_POLYGON_RPC_URL || 'https://polygon-rpc.com',
      blockExplorer: 'https://polygonscan.com'
    },
    mumbai: {
      chainId: 80001,
      name: 'Polygon Mumbai Testnet',
      rpcUrl: process.env.REACT_APP_MUMBAI_RPC_URL || 'https://rpc-mumbai.maticvigil.com',
      blockExplorer: 'https://mumbai.polygonscan.com'
    }
  },

  // Contract addresses by network
  contracts: {
    1: { // Ethereum Mainnet
      address: process.env.REACT_APP_CONTRACT_ADDRESS_MAINNET || '0x0000000000000000000000000000000000000000',
      name: 'CertSig Elite Knowledge NFT'
    },
    137: { // Polygon Mainnet
      address: process.env.REACT_APP_CONTRACT_ADDRESS_POLYGON || '0x22831611004eD557E9ddB43e262Df64909Dd8b6E',
      name: 'CertSig Elite Knowledge NFT'
    },
    80001: { // Polygon Mumbai
      address: process.env.REACT_APP_CONTRACT_ADDRESS_MUMBAI || '0x0000000000000000000000000000000000000000',
      name: 'CertSig Elite Knowledge NFT (Test)'
    }
  },

  // Contract ABI
  abi: KnowledgeNFTABI,

  // NFT Types configuration
  nftTypes: {
    K: {
      name: 'Knowledge Certificate',
      description: 'Basic knowledge certification NFT',
      image: '/images/k-type.png',
      attributes: ['Basic', 'Knowledge', 'Certificate']
    },
    H: {
      name: 'Honor Certificate',
      description: 'Advanced honor certification NFT',
      image: '/images/h-type.png',
      attributes: ['Advanced', 'Honor', 'Certificate']
    },
    E: {
      name: 'Elite Certificate',
      description: 'Premium elite certification NFT',
      image: '/images/e-type.png',
      attributes: ['Premium', 'Elite', 'Certificate']
    },
    L: {
      name: 'Legacy Certificate',
      description: 'Ultimate legacy certification NFT',
      image: '/images/l-type.png',
      attributes: ['Ultimate', 'Legacy', 'Certificate']
    }
  },

  // Minting configuration
  minting: {
    maxSupply: 10000,
    mintPrice: '0.1', // ETH
    maxPerWallet: 5,
    maxPerTransaction: 1
  }
};

export default contractConfig;