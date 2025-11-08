const ethers = require('ethers');
const fs = require('fs');
const path = require('path');
const UnstoppableDomainsService = require('./unstoppable_domains');

class MintingEngine {
  constructor() {
    this.provider = null;
    this.signer = null;
    this.contract = null;
    this.config = this.loadConfig();
    this.unstoppableDomains = new UnstoppableDomainsService();
  }

  loadConfig() {
    // Load configuration from environment variables
    return {
      rpcUrl: process.env.RPC_URL,
      privateKey: process.env.PRIVATE_KEY,
      accountAddress: process.env.ACCOUNT_ADDRESS,
      contractAddress: process.env.CONTRACT_ADDRESS
    };
  }

  async initialize() {
    try {
      // Initialize provider
      this.provider = new ethers.providers.JsonRpcProvider(this.config.rpcUrl);

      // Initialize signer
      this.signer = new ethers.Wallet(this.config.privateKey, this.provider);

      // Load contract ABI
      const abiPath = path.join(__dirname, '../../shared/contracts/KnowledgeNFT_abi.json');
      const abi = JSON.parse(fs.readFileSync(abiPath, 'utf8'));

      // Create contract instance
      this.contract = new ethers.Contract(this.config.contractAddress, abi, this.signer);

      console.log('Minting engine initialized successfully');
    } catch (error) {
      console.error('Failed to initialize minting engine:', error);
      throw error;
    }
  }

  validateTransactionParams(metadataUri, recipientAddress = null) {
    const errors = {};

    if (!metadataUri) {
      errors.metadataUri = 'Metadata URI is required';
    } else if (!metadataUri.startsWith('ipfs://')) {
      errors.metadataUri = 'Invalid IPFS URI format';
    }

    if (recipientAddress && !ethers.utils.isAddress(recipientAddress)) {
      errors.recipientAddress = 'Invalid Ethereum address';
    }

    return errors;
  }

  async mintNFT(metadataUri, recipientAddress = null, options = {}) {
    try {
      // Validate inputs
      const validationErrors = this.validateTransactionParams(metadataUri, recipientAddress);
      if (Object.keys(validationErrors).length > 0) {
        throw new Error(`Validation errors: ${JSON.stringify(validationErrors)}`);
      }

      // Use recipient address or default to account address
      const recipient = recipientAddress || this.config.accountAddress;

      console.log(`Minting NFT to ${recipient} with URI: ${metadataUri}`);

      // Estimate gas
      const gasEstimate = await this.contract.estimateGas.mintKnowledgeNFT(recipient, metadataUri);
      const gasLimit = gasEstimate.mul(120).div(100); // Add 20% buffer

      // Mint the NFT
      const tx = await this.contract.mintKnowledgeNFT(recipient, metadataUri, {
        gasLimit: gasLimit
      });

      console.log(`Transaction sent: ${tx.hash}`);

      // Wait for confirmation
      const receipt = await tx.wait();

      if (receipt.status === 1) {
        console.log(`NFT minted successfully! Transaction: ${tx.hash}`);
        const tokenId = receipt.events?.find(e => e.event === 'Transfer')?.args?.tokenId?.toString();

        let domainResult = null;

        // Handle Web3 identity upgrade if requested
        if (options.web3Identity && options.domainName) {
          try {
            console.log(`Purchasing Web3 domain: ${options.domainName}.certsig.crypto`);
            domainResult = await this.unstoppableDomains.purchaseDomain(options.domainName, recipient);

            if (domainResult.success) {
              // Link domain to NFT metadata
              const domainLink = this.unstoppableDomains.createDomainLinkMetadata(
                domainResult.domain,
                tokenId,
                recipient
              );

              console.log(`Domain ${domainResult.domain} linked to NFT ${tokenId}`);
            }
          } catch (domainError) {
            console.error('Domain purchase failed, but NFT minting succeeded:', domainError.message);
            // Don't fail the entire operation if domain purchase fails
            domainResult = { error: domainError.message };
          }
        }

        return {
          success: true,
          transactionHash: tx.hash,
          tokenId: tokenId,
          receipt: receipt,
          web3Identity: domainResult
        };
      } else {
        throw new Error('Transaction failed');
      }

    } catch (error) {
      console.error('Minting failed:', error);
      throw error;
    }
  }

  async getCurrentTokenId() {
    try {
      const tokenId = await this.contract.currentTokenId();
      return tokenId.toString();
    } catch (error) {
      console.error('Failed to get current token ID:', error);
      throw error;
    }
  }
}

module.exports = MintingEngine;
