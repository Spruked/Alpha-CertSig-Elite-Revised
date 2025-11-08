const { DateTime } = require('luxon');

class MetadataBuilder {
  constructor() {
    // NFT type configurations
    this.nftTypes = {
      K: {
        name: 'Knowledge Certificate',
        description: 'Basic knowledge certification NFT',
        attributes: [
          { trait_type: 'Type', value: 'Knowledge' },
          { trait_type: 'Rarity', value: 'Basic' },
          { trait_type: 'Category', value: 'Certificate' }
        ]
      },
      H: {
        name: 'Honor Certificate',
        description: 'Advanced honor certification NFT',
        attributes: [
          { trait_type: 'Type', value: 'Honor' },
          { trait_type: 'Rarity', value: 'Advanced' },
          { trait_type: 'Category', value: 'Certificate' }
        ]
      },
      E: {
        name: 'Elite Certificate',
        description: 'Premium elite certification NFT',
        attributes: [
          { trait_type: 'Type', value: 'Elite' },
          { trait_type: 'Rarity', value: 'Premium' },
          { trait_type: 'Category', value: 'Certificate' }
        ]
      },
      L: {
        name: 'Legacy Certificate',
        description: 'Ultimate legacy certification NFT',
        attributes: [
          { trait_type: 'Type', value: 'Legacy' },
          { trait_type: 'Rarity', value: 'Ultimate' },
          { trait_type: 'Category', value: 'Certificate' }
        ]
      }
    };
  }

  generateCertificateMetadata(certificateData) {
    const {
      type,
      recipientName,
      recipientAddress,
      issuerName,
      courseName,
      completionDate,
      grade,
      certificateId,
      imageUri,
      description
    } = certificateData;

    const nftType = this.nftTypes[type];
    if (!nftType) {
      throw new Error(`Invalid NFT type: ${type}`);
    }

    // Generate unique token name
    const tokenName = `${nftType.name} #${certificateId}`;

    // Build metadata object
    const metadata = {
      name: tokenName,
      description: description || nftType.description,
      image: imageUri,
      external_url: `https://certsig.elite/certificate/${certificateId}`,
      attributes: [
        ...nftType.attributes,
        { trait_type: 'Certificate ID', value: certificateId },
        { trait_type: 'Recipient', value: recipientName },
        { trait_type: 'Issuer', value: issuerName },
        { trait_type: 'Course', value: courseName },
        { trait_type: 'Completion Date', value: completionDate },
        { trait_type: 'Grade', value: grade || 'N/A' },
        { trait_type: 'Blockchain', value: 'Polygon' },
        { trait_type: 'Mint Date', value: DateTime.utc().toISO() }
      ],
      properties: {
        recipient: {
          name: recipientName,
          address: recipientAddress
        },
        issuer: {
          name: issuerName
        },
        certificate: {
          id: certificateId,
          type: type,
          course: courseName,
          completionDate: completionDate,
          grade: grade
        }
      }
    };

    return metadata;
  }

  generateBasicMetadata(title, description, author, tags = []) {
    const metadata = {
      name: title,
      description: description,
      author: author,
      tags: tags,
      timestamp: DateTime.utc().toISO(),
      attributes: tags.map(tag => ({
        trait_type: 'Tag',
        value: tag
      }))
    };

    return metadata;
  }

  // Generate metadata for different certificate types
  generateKnowledgeCertificate(data) {
    return this.generateCertificateMetadata({
      type: 'K',
      ...data
    });
  }

  generateHonorCertificate(data) {
    return this.generateCertificateMetadata({
      type: 'H',
      ...data
    });
  }

  generateEliteCertificate(data) {
    return this.generateCertificateMetadata({
      type: 'E',
      ...data
    });
  }

  generateLegacyCertificate(data) {
    return this.generateCertificateMetadata({
      type: 'L',
      ...data
    });
  }

  // Validate metadata structure
  validateMetadata(metadata) {
    const requiredFields = ['name', 'description', 'image'];
    const missingFields = requiredFields.filter(field => !metadata[field]);

    if (missingFields.length > 0) {
      throw new Error(`Missing required metadata fields: ${missingFields.join(', ')}`);
    }

    // Validate image URI
    if (metadata.image && !metadata.image.startsWith('ipfs://') && !metadata.image.startsWith('http')) {
      throw new Error('Image URI must be an IPFS URI or HTTP URL');
    }

    return true;
  }

  // Add additional attributes to existing metadata
  addAttributes(metadata, newAttributes) {
    if (!metadata.attributes) {
      metadata.attributes = [];
    }

    metadata.attributes.push(...newAttributes);
    return metadata;
  }

  // Generate collection metadata
  generateCollectionMetadata(collectionData) {
    const {
      name,
      description,
      image,
      external_link,
      seller_fee_basis_points,
      fee_recipient
    } = collectionData;

    return {
      name: name,
      description: description,
      image: image,
      external_link: external_link,
      seller_fee_basis_points: seller_fee_basis_points || 500, // 5%
      fee_recipient: fee_recipient,
      properties: {
        category: 'certificates',
        blockchain: 'Polygon',
        collection: 'CertSig Elite'
      }
    };
  }
}

module.exports = MetadataBuilder;
