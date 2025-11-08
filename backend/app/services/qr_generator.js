const QRCode = require('qrcode');

class QRGenerator {
  // Generate QR code as data URL (base64)
  async generateQRCode(url, certificateId) {
    try {
      const qrOptions = {
        errorCorrectionLevel: 'M',
        type: 'image/png',
        quality: 0.92,
        margin: 1,
        color: {
          dark: '#000000',
          light: '#FFFFFF'
        },
        width: 256
      };

      // Generate QR code as data URL
      const qrDataUrl = await QRCode.toDataURL(url, qrOptions);

      return {
        certificateId: certificateId,
        url: url,
        qrCode: qrDataUrl,
        format: 'png',
        size: '256x256'
      };

    } catch (error) {
      console.error('QR code generation failed:', error);
      throw new Error(`Failed to generate QR code: ${error.message}`);
    }
  }

  // Generate QR code as SVG string
  async generateQRCodeSVG(url, certificateId) {
    try {
      const qrOptions = {
        errorCorrectionLevel: 'M',
        type: 'svg',
        margin: 1,
        color: {
          dark: '#000000',
          light: '#FFFFFF'
        },
        width: 256
      };

      // Generate QR code as SVG
      const qrSvg = await QRCode.toString(url, qrOptions);

      return {
        certificateId: certificateId,
        url: url,
        qrCode: qrSvg,
        format: 'svg',
        size: '256x256'
      };

    } catch (error) {
      console.error('QR code SVG generation failed:', error);
      throw new Error(`Failed to generate QR code SVG: ${error.message}`);
    }
  }

  // Generate QR code with custom styling
  async generateStyledQRCode(url, certificateId, style = {}) {
    try {
      const defaultStyle = {
        color: {
          dark: '#DC143C', // Crimson for Elite branding
          light: '#FFFFFF'
        },
        errorCorrectionLevel: 'M',
        type: 'image/png',
        quality: 0.92,
        margin: 2,
        width: 300
      };

      const qrOptions = { ...defaultStyle, ...style };

      const qrDataUrl = await QRCode.toDataURL(url, qrOptions);

      return {
        certificateId: certificateId,
        url: url,
        qrCode: qrDataUrl,
        format: 'png',
        size: `${qrOptions.width}x${qrOptions.width}`,
        style: qrOptions.color
      };

    } catch (error) {
      console.error('Styled QR code generation failed:', error);
      throw new Error(`Failed to generate styled QR code: ${error.message}`);
    }
  }

  // Generate QR code for certificate verification
  async generateCertificateQR(certificateId, blockchain = 'polygon') {
    const verificationUrl = `https://certsig.elite/verify/${certificateId}?chain=${blockchain}`;

    return this.generateStyledQRCode(
      verificationUrl,
      certificateId,
      {
        color: {
          dark: '#8B0000', // Dark red for certificates
          light: '#F5DEB3' // Wheat background
        },
        width: 400
      }
    );
  }

  // Batch generate QR codes
  async generateBatchQRCodes(urls) {
    try {
      const results = [];

      for (const { url, id } of urls) {
        const qrCode = await this.generateQRCode(url, id);
        results.push(qrCode);
      }

      return results;

    } catch (error) {
      console.error('Batch QR code generation failed:', error);
      throw new Error(`Batch QR generation failed: ${error.message}`);
    }
  }
}

module.exports = QRGenerator;
