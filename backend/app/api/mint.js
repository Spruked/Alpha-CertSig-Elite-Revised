const express = require('express');
const router = express.Router();
const MintingEngine = require('../services/mint_engine');
const MetadataBuilder = require('../services/metadata_builder');
const IPFSUploader = require('../services/ipfs_upload');
const QRGenerator = require('../services/qr_generator');

// Initialize services
let mintingEngine;
let metadataBuilder;
let ipfsUploader;

async function initializeServices() {
  if (!mintingEngine) {
    mintingEngine = new MintingEngine();
    await mintingEngine.initialize();
  }
  if (!metadataBuilder) {
    metadataBuilder = new MetadataBuilder();
  }
  if (!ipfsUploader) {
    ipfsUploader = new IPFSUploader();
  }
}

// POST /api/mint - Mint a new certificate NFT
router.post('/', async (req, res) => {
  try {
    await initializeServices();

    const {
      type, // 'K', 'H', 'E', 'L'
      recipientName,
      recipientAddress,
      issuerName,
      courseName,
      completionDate,
      grade,
      description,
      certificateImage, // Base64 encoded image
      web3Identity, // Boolean: whether to purchase Web3 domain
      domainName // Domain name for Web3 identity (without .certsig.crypto)
    } = req.body;

    // Validate required fields
    if (!type || !recipientName || !recipientAddress || !issuerName || !courseName) {
      return res.status(400).json({
        error: 'Missing required fields',
        required: ['type', 'recipientName', 'recipientAddress', 'issuerName', 'courseName']
      });
    }

    // Validate NFT type
    if (!['K', 'H', 'E', 'L'].includes(type)) {
      return res.status(400).json({
        error: 'Invalid NFT type. Must be K, H, E, or L'
      });
    }

    console.log(`Minting ${type} certificate for ${recipientName}`);

    // Generate certificate ID
    const certificateId = `CERT-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;

    // Generate metadata based on type
    let metadata;
    const baseData = {
      recipientName,
      recipientAddress,
      issuerName,
      courseName,
      completionDate: completionDate || new Date().toISOString().split('T')[0],
      grade,
      certificateId,
      description
    };

    switch (type) {
      case 'K':
        metadata = metadataBuilder.generateKnowledgeCertificate(baseData);
        break;
      case 'H':
        metadata = metadataBuilder.generateHonorCertificate(baseData);
        break;
      case 'E':
        metadata = metadataBuilder.generateEliteCertificate(baseData);
        break;
      case 'L':
        metadata = metadataBuilder.generateLegacyCertificate(baseData);
        break;
    }

    // Upload certificate image to IPFS if provided
    if (certificateImage) {
      try {
        // Convert base64 to buffer
        const imageBuffer = Buffer.from(certificateImage.replace(/^data:image\/\w+;base64,/, ''), 'base64');
        const imageUri = await ipfsUploader.uploadCertificateImage(imageBuffer, `certificate-${certificateId}.png`);
        metadata.image = imageUri;
      } catch (error) {
        console.warn('Failed to upload certificate image:', error.message);
        // Continue without image
      }
    }

    // Validate metadata
    metadataBuilder.validateMetadata(metadata);

    // Upload metadata to IPFS
    const metadataUri = await ipfsUploader.uploadToIPFS(metadata);

    // Mint the NFT
    const mintOptions = {};
    if (web3Identity && domainName) {
      mintOptions.web3Identity = true;
      mintOptions.domainName = domainName;
      console.log(`Including Web3 identity upgrade: ${domainName}.certsig.crypto`);
    }

    const mintResult = await mintingEngine.mintNFT(metadataUri, recipientAddress, mintOptions);

    // Generate QR code for verification
    const qrCode = await QRGenerator.generateQRCode(
      `https://certsig.elite/verify/${mintResult.tokenId}`,
      certificateId
    );

    res.json({
      success: true,
      certificate: {
        id: certificateId,
        type: type,
        tokenId: mintResult.tokenId,
        transactionHash: mintResult.transactionHash,
        metadataUri: metadataUri,
        openseaUrl: `https://opensea.io/assets/matic/${process.env.CONTRACT_ADDRESS_POLYGON}/${mintResult.tokenId}`,
        verificationUrl: `https://certsig.elite/verify/${mintResult.tokenId}`
      },
      qrCode: qrCode,
      metadata: metadata,
      web3Identity: mintResult.web3Identity ? {
        domain: mintResult.web3Identity.domain,
        transactionId: mintResult.web3Identity.transactionId,
        orderId: mintResult.web3Identity.orderId,
        cost: mintResult.web3Identity.cost,
        verificationUrl: `https://unstoppabledomains.com/d/${mintResult.web3Identity.domain}`
      } : null
    });

  } catch (error) {
    console.error('Minting error:', error);
    res.status(500).json({
      error: 'Minting failed',
      message: error.message
    });
  }
});

// GET /api/mint/types - Get available NFT types
router.get('/types', (req, res) => {
  const types = {
    K: {
      name: 'Knowledge Certificate',
      description: 'Basic knowledge certification NFT',
      price: '0.01',
      rarity: 'Basic'
    },
    H: {
      name: 'Honor Certificate',
      description: 'Advanced honor certification NFT',
      price: '0.05',
      rarity: 'Advanced'
    },
    E: {
      name: 'Elite Certificate',
      description: 'Premium elite certification NFT',
      price: '0.1',
      rarity: 'Premium'
    },
    L: {
      name: 'Legacy Certificate',
      description: 'Ultimate legacy certification NFT',
      price: '0.25',
      rarity: 'Ultimate'
    }
  };

  res.json({ types });
});

// GET /api/mint/status/:tokenId - Check minting status
router.get('/status/:tokenId', async (req, res) => {
  try {
    await initializeServices();

    const { tokenId } = req.params;
    const currentTokenId = await mintingEngine.getCurrentTokenId();

    const minted = parseInt(tokenId) <= parseInt(currentTokenId);

    res.json({
      tokenId: tokenId,
      minted: minted,
      currentTokenId: currentTokenId
    });

  } catch (error) {
    console.error('Status check error:', error);
    res.status(500).json({
      error: 'Status check failed',
      message: error.message
    });
  }
});

module.exports = router;
