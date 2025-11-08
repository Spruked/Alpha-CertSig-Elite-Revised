const axios = require('axios');

class UnstoppableDomainsService {
  constructor() {
    this.apiKey = process.env.UNSTOPPABLE_DOMAINS_API_KEY;
    this.baseUrl = 'https://api.unstoppabledomains.com';
    this.resellerId = process.env.UNSTOPPABLE_DOMAINS_RESELLER_ID;
  }

  async purchaseDomain(domainName, ownerAddress) {
    try {
      if (!this.apiKey || !this.resellerId) {
        throw new Error('Unstoppable Domains API credentials not configured');
      }

      const fullDomain = `${domainName}.certsig.crypto`;

      // Check domain availability
      const availability = await this.checkDomainAvailability(fullDomain);
      if (!availability.available) {
        throw new Error(`Domain ${fullDomain} is not available`);
      }

      // Purchase domain
      const purchaseData = {
        domain: fullDomain,
        owner: ownerAddress,
        duration: 1, // 1 year (but permanent for .crypto)
        paymentMethod: 'crypto',
        resellerId: this.resellerId
      };

      const response = await axios.post(
        `${this.baseUrl}/v1/reseller/domains/purchase`,
        purchaseData,
        {
          headers: {
            'Authorization': `Bearer ${this.apiKey}`,
            'Content-Type': 'application/json'
          },
          timeout: 30000
        }
      );

      if (response.status === 200) {
        return {
          success: true,
          domain: fullDomain,
          transactionId: response.data.transactionId,
          orderId: response.data.orderId,
          cost: response.data.cost
        };
      } else {
        throw new Error(`Domain purchase failed: ${response.data.message}`);
      }

    } catch (error) {
      console.error('Domain purchase failed:', error.message);
      throw error;
    }
  }

  async checkDomainAvailability(domainName) {
    try {
      const response = await axios.get(
        `${this.baseUrl}/v1/domains/${domainName}/availability`,
        {
          headers: {
            'Authorization': `Bearer ${this.apiKey}`
          },
          timeout: 10000
        }
      );

      return {
        available: response.data.available,
        price: response.data.price,
        currency: response.data.currency
      };

    } catch (error) {
      console.error('Domain availability check failed:', error.message);
      throw error;
    }
  }

  async setDomainRecords(domainName, records) {
    try {
      const response = await axios.post(
        `${this.baseUrl}/v1/domains/${domainName}/records`,
        { records },
        {
          headers: {
            'Authorization': `Bearer ${this.apiKey}`,
            'Content-Type': 'application/json'
          },
          timeout: 15000
        }
      );

      return response.data;

    } catch (error) {
      console.error('Setting domain records failed:', error.message);
      throw error;
    }
  }

  // Link domain to NFT metadata
  createDomainLinkMetadata(domainName, nftTokenId, ownerAddress) {
    return {
      domain: domainName,
      linkedNFT: {
        tokenId: nftTokenId,
        contractAddress: process.env.CONTRACT_ADDRESS_POLYGON,
        blockchain: 'polygon',
        owner: ownerAddress
      },
      verificationUrl: `https://unstoppabledomains.com/d/${domainName}`,
      timestamp: new Date().toISOString()
    };
  }

  // Validate domain ownership
  async verifyDomainOwnership(domainName, expectedOwner) {
    try {
      const response = await axios.get(
        `${this.baseUrl}/v1/domains/${domainName}`,
        {
          headers: {
            'Authorization': `Bearer ${this.apiKey}`
          },
          timeout: 10000
        }
      );

      const domainOwner = response.data.owner;
      return domainOwner.toLowerCase() === expectedOwner.toLowerCase();

    } catch (error) {
      console.error('Domain ownership verification failed:', error.message);
      return false;
    }
  }

  // Get domain pricing
  async getDomainPricing() {
    try {
      const response = await axios.get(
        `${this.baseUrl}/v1/pricing/domains`,
        {
          headers: {
            'Authorization': `Bearer ${this.apiKey}`
          },
          timeout: 10000
        }
      );

      return response.data;

    } catch (error) {
      console.error('Getting domain pricing failed:', error.message);
      throw error;
    }
  }
}

module.exports = UnstoppableDomainsService;