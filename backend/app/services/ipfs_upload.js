const axios = require('axios');
const FormData = require('form-data');

class IPFSUploader {
  constructor() {
    this.token = this.getWeb3StorageToken();
  }

  getWeb3StorageToken() {
    const token = process.env.WEB3_STORAGE_TOKEN;
    if (!token || token.length < 20) {
      throw new Error('Invalid or missing WEB3_STORAGE_TOKEN');
    }
    return token;
  }

  async uploadToIPFS(metadata) {
    try {
      // Prepare metadata
      let metadataJson;
      if (typeof metadata === 'object') {
        metadataJson = JSON.stringify(metadata, null, 2);
      } else {
        metadataJson = metadata;
      }

      // Validate JSON
      try {
        JSON.parse(metadataJson);
      } catch (error) {
        throw new Error('Invalid JSON metadata');
      }

      // Prepare form data
      const formData = new FormData();
      formData.append('file', metadataJson, {
        filename: 'metadata.json',
        contentType: 'application/json'
      });

      // Prepare headers
      const headers = {
        'Authorization': `Bearer ${this.token}`,
        ...formData.getHeaders()
      };

      console.log('Uploading metadata to IPFS...');

      // Upload to Web3.Storage
      const response = await axios.post(
        'https://api.web3.storage/upload',
        formData,
        {
          headers,
          timeout: 30000,
          maxContentLength: Infinity,
          maxBodyLength: Infinity
        }
      );

      if (response.status === 200) {
        const cid = response.data.cid;
        if (!cid) {
          throw new Error('No CID returned from Web3.Storage');
        }

        const ipfsUri = `ipfs://${cid}`;
        console.log(`Successfully uploaded to IPFS: ${ipfsUri}`);
        return ipfsUri;
      } else {
        const errorMsg = `IPFS upload failed with status ${response.status}`;
        console.error(errorMsg, response.data);
        throw new Error(errorMsg);
      }

    } catch (error) {
      console.error('IPFS upload failed:', error.message);
      throw error;
    }
  }

  async verifyIPFSUpload(ipfsUri) {
    try {
      if (!ipfsUri.startsWith('ipfs://')) {
        return false;
      }

      // Extract CID from URI
      const cid = ipfsUri.substring(7); // Remove 'ipfs://' prefix

      // Try to access via public IPFS gateway
      const gatewayUrl = `https://ipfs.io/ipfs/${cid}`;

      const response = await axios.head(gatewayUrl, { timeout: 10000 });
      return response.status === 200;

    } catch (error) {
      console.warn('IPFS verification failed:', error.message);
      return false;
    }
  }

  // Upload certificate image to IPFS
  async uploadCertificateImage(imageBuffer, filename = 'certificate.png') {
    try {
      // Prepare form data for image
      const formData = new FormData();
      formData.append('file', imageBuffer, {
        filename: filename,
        contentType: 'image/png'
      });

      // Prepare headers
      const headers = {
        'Authorization': `Bearer ${this.token}`,
        ...formData.getHeaders()
      };

      console.log('Uploading certificate image to IPFS...');

      // Upload to Web3.Storage
      const response = await axios.post(
        'https://api.web3.storage/upload',
        formData,
        {
          headers,
          timeout: 60000, // Longer timeout for images
          maxContentLength: Infinity,
          maxBodyLength: Infinity
        }
      );

      if (response.status === 200) {
        const cid = response.data.cid;
        if (!cid) {
          throw new Error('No CID returned from Web3.Storage');
        }

        const ipfsUri = `ipfs://${cid}`;
        console.log(`Successfully uploaded certificate image to IPFS: ${ipfsUri}`);
        return ipfsUri;
      } else {
        throw new Error(`Image upload failed with status ${response.status}`);
      }

    } catch (error) {
      console.error('Certificate image upload failed:', error.message);
      throw error;
    }
  }
}

module.exports = IPFSUploader;