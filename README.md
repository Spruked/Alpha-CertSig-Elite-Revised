# AlphaCertSig Elite - NFT Certificate Minting Platform

A comprehensive, secure NFT certificate minting platform built with Python Flask backend and React frontend, featuring Web3 identity integration, Unstoppable Domains, and advanced security features.

## 🚀 Features

- **4 Certificate Types**: Knowledge (K), Honor (H), Elite (E), Legacy (L) with tiered pricing
- **Web3 Identity Integration**: Optional permanent blockchain domains via Unstoppable Domains
- **Blockchain Integration**: Polygon network with MetaMask wallet connection
- **IPFS Storage**: Decentralized metadata and certificate storage
- **AI-Generated Metadata**: Dynamic content generation with Prometheus AI
- **Advanced Security**: Rate limiting, input validation, audit logging, and threat detection
- **Real-time Dashboard**: Live monitoring and system management
- **QR Code Verification**: Instant certificate authenticity verification
- **Export Capabilities**: PDF/CSV generation for certificate management

## 🏗️ Architecture

### Backend (Python Flask)
```
alpha-mint-engine/
├── app.py                          # Main Flask application with security middleware
├── config/
│   ├── secure_config.py           # Environment-based configuration management
│   └── encryption.key             # Encryption keys for sensitive data
├── security/
│   ├── input_validator.py         # Comprehensive input validation
│   ├── middleware.py              # Security middleware and API key auth
│   ├── logging_config.py          # Structured logging configuration
│   ├── error_handler.py           # Error handling and retry logic
│   ├── monitoring.py              # Performance monitoring and metrics
│   └── advanced_security.py       # Advanced security features
├── services/
│   └── domain_service.py          # Unstoppable Domains integration
├── ai_module/
│   └── metadata_generator.py      # AI-powered metadata generation
├── minting_engine/
│   └── mint_nft.py                # Blockchain minting logic
├── ipfs_uploader/
│   └── ipfs_upload.py             # IPFS file upload service
├── dashboard/
│   ├── app.py                     # Real-time monitoring dashboard
│   └── templates/                 # Dashboard HTML templates
├── web3_connection/
│   └── connect_web3.py            # Web3.js/Ethers.js integration
├── contracts/
│   └── KnowledgeNFT.sol           # Smart contract source
├── token_extensions/
│   └── KnowledgeNFT_extended.sol  # Extended contract features
└── vault_integration/
    └── vault_trigger_hook.py      # Legacy vault integration
```

### Frontend (React)
```
alpha-mint-engine/frontend/
├── src/
│   ├── App.jsx                    # Main React application
│   ├── components/
│   │   ├── NFTMintPanel.jsx      # Certificate minting form with Web3 identity
│   │   ├── CheckoutFlow.jsx      # Payment processing
│   │   ├── Web3IdentityDisclaimer.jsx # Legal disclaimers
│   │   └── VaultViewer.jsx       # NFT vault viewer
│   └── index.js                  # React entry point
├── public/
│   └── index.html                # HTML template
├── package.json                  # Node.js dependencies
└── tailwind.config.js           # Tailwind CSS configuration
```

### Shared Assets
```
shared/
├── contracts/
│   └── KnowledgeNFT_abi.json      # Smart contract ABI
└── logos/
    └── elite-seal.svg            # Elite branding assets
```

## 🛠️ Quick Start

### Prerequisites
- Python 3.8+
- Node.js 18+
- Docker & Docker Compose (optional)
- MetaMask wallet
- Polygon RPC endpoint
- Web3.Storage API key
- Unstoppable Domains API credentials (optional)

### Local Development Setup

1. **Clone and navigate to the project:**
   ```bash
   cd alpha-mint-engine
   ```

2. **Backend Setup:**
   ```bash
   # Install Python dependencies
   pip install -r requirements.txt

   # Copy environment configuration
   cp .env.example .env

   # Edit .env with your configuration (see Environment Variables section)
   ```

3. **Frontend Setup:**
   ```bash
   cd frontend
   npm install
   cd ..
   ```

4. **Security Setup:**
   ```bash
   # Run security validation
   python security_setup.py setup
   python security_setup.py validate
   ```

5. **Start the Application:**
   ```bash
   # Start backend (in one terminal)
   python app.py

   # Start frontend (in another terminal)
   cd frontend && npm start

   # Optional: Start dashboard
   python start_dashboard.py
   ```

### Docker Setup (Recommended)

```bash
# Build and start all services
docker-compose up --build

# Or run in background
docker-compose up -d --build
```

## ⚙️ Environment Configuration

Create a `.env` file in the `alpha-mint-engine` directory:

```env
# Flask Configuration
FLASK_SECRET_KEY=your-secret-key-here
FLASK_ENV=development

# API Configuration
API_KEY=your-api-key-here

# Blockchain Configuration
RPC_URL=https://polygon-rpc.com
PRIVATE_KEY=your-private-key
ACCOUNT_ADDRESS=your-account-address
CONTRACT_ADDRESS=your-contract-address

# Storage Configuration
WEB3_STORAGE_TOKEN=your-web3-storage-token

# Unstoppable Domains (Optional)
UD_API_KEY=your-ud-api-key
UD_RESELLER_ID=your-reseller-id

# External APIs
USDA_API_KEY=your-usda-api-key
POLYGON_API_KEY=your-polygon-api-key

# Security Configuration
RATE_LIMIT_REQUESTS=100
RATE_LIMIT_WINDOW=3600
MAX_REQUEST_SIZE=1048576

# Logging
LOG_LEVEL=INFO
LOG_FILE=logs/app.log

# Dashboard
DASHBOARD_PORT=5001
```

## 🔧 API Endpoints

### Health Check
```http
GET /health
```

### Mint NFT Certificate
```http
POST /mint
Content-Type: application/json
X-API-Key: your-api-key

{
  "type": "K",
  "recipientName": "John Doe",
  "recipientAddress": "0x1234...",
  "issuerName": "CertSig Elite",
  "courseName": "Advanced Blockchain",
  "completionDate": "2025-01-15",
  "grade": "A+",
  "description": "Certificate description",
  "web3_domain_opt_in": true,
  "domain_name": "johndoe"
}
```

### Certificate Types & Pricing
- **K (Knowledge)**: 0.01 MATIC - Basic knowledge certification
- **H (Honor)**: 0.05 MATIC - Advanced honor certification
- **E (Elite)**: 0.1 MATIC - Premium elite certification
- **L (Legacy)**: 0.25 MATIC - Ultimate legacy certification
- **Web3 Identity**: +$49 USD - Permanent blockchain domain

## 🚀 Deployment

### Production Docker Deployment

1. **Build production images:**
   ```bash
   docker-compose -f docker-compose.prod.yml up --build
   ```

2. **Scale services:**
   ```bash
   docker-compose up -d --scale backend=3
   ```

### Manual Production Setup

1. **Backend:**
   ```bash
   gunicorn --bind 0.0.0.0:8000 --workers 4 app:app
   ```

2. **Frontend:**
   ```bash
   cd frontend && npm run build
   # Serve build directory with nginx
   ```

## 🔒 Security Features

- **Rate Limiting**: Configurable request limits per IP
- **Input Validation**: Comprehensive data sanitization
- **API Key Authentication**: Secure endpoint access
- **Audit Logging**: Complete request/response tracking
- **OWASP Headers**: Security header implementation
- **IP Blocking**: Automatic threat detection
- **Encryption**: Sensitive data encryption at rest
- **Monitoring**: Real-time security metrics

## 📊 Dashboard

Access the monitoring dashboard at `http://localhost:5001`:

- **System Metrics**: CPU, memory, and network usage
- **Security Audit**: Threat detection and compliance
- **Performance Monitoring**: Response times and throughput
- **Configuration Management**: Runtime settings
- **Alert System**: Configurable notifications

## 🧪 Testing

```bash
# Run backend tests
pytest

# Run security validation
python security_setup.py validate

# Test domain service
python test_domains.py
```

## 📚 Documentation

- [Dashboard Integration](docs/DASHBOARD_INTEGRATION.md)
- [Merge Guide](docs/MERGE_GUIDE.md)
- [Tailwind & ABI Guide](docs/TAILWIND_AND_ABI.md)
- [API Documentation](docs/API.md)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new features
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## ⚠️ Disclaimer

This software is for educational and development purposes. Always test thoroughly before production deployment. Web3 integration involves real blockchain transactions - use test networks for development.
│   ├── components/
│   │   ├── MintForm.js        # Certificate minting form
│   │   ├── NFTCard.js         # NFT display component
│   │   ├── Navbar.js          # Navigation component
│   │   ├── ConnectWallet.js   # MetaMask connection
│   │   ├── MintPreview.js     # Mint preview component
│   │   ├── CertificateRender.js # Certificate display
│   │   ├── MintSuccessScreen.js # Success screen
│   │   └── CertSigBadge.js    # Elite seal badge
│   ├── pages/
│   │   ├── Home.js            # Landing page
│   │   ├── Mint.js            # Main minting page
│   │   ├── ViewNFT.js         # NFT viewing page
│   │   └── Export.js          # Export functionality
│   ├── services/
│   │   ├── nftService.js      # Backend API calls
│   │   └── exportService.js   # Export API calls
│   ├── web3/
│   │   ├── contractConfig.js  # Contract configuration
│   │   ├── ethUtils.js        # Web3 utilities
│   │   └── hooks/
│   │       └── useWallet.js   # Wallet state hook
│   └── App.js
├── Dockerfile
├── package.json
└── tailwind.config.js
```

### Shared Assets
```
shared/
├── contracts/
│   └── KnowledgeNFT_abi.json  # Smart contract ABI
├── docs/                      # Documentation
├── exports/                   # Generated exports
├── logos/
│   └── elite-seal.svg         # Elite seal SVG
└── contracts/                 # Contract ABIs
```

## 🛠️ Setup & Installation

### Prerequisites
- Node.js 18+
- MongoDB
- MetaMask wallet
- Polygon RPC endpoint
- Web3.Storage API key

### Backend Setup

1. **Install dependencies:**
   ```bash
   cd backend
   npm install
   ```

2. **Environment configuration:**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

3. **Required environment variables:**
   ```env
   # Database
   MONGODB_URI=mongodb://localhost:27017/certsig

   # Blockchain
   RPC_URL=https://polygon-rpc.com
   PRIVATE_KEY=your_private_key
   ACCOUNT_ADDRESS=your_account_address
   CONTRACT_ADDRESS_POLYGON=your_contract_address

   # Storage
   WEB3_STORAGE_TOKEN=your_web3_storage_token

   # External APIs
   USDA_API_KEY=your_usda_api_key
   POLYGON_API_KEY=your_polygon_api_key

   # Server
   PORT=3000
   NODE_ENV=development
   ```

4. **Start the backend:**
   ```bash
   npm run dev
   ```

### Frontend Setup

1. **Install dependencies:**
   ```bash
   cd frontend
   npm install
   ```

2. **Environment configuration:**
   ```bash
   # Create .env.local
   REACT_APP_API_URL=http://localhost:3000
   REACT_APP_CONTRACT_ADDRESS_POLYGON=your_contract_address
   REACT_APP_MUMBAI_RPC_URL=https://rpc-mumbai.maticvigil.com
   ```

3. **Start the frontend:**
   ```bash
   npm run dev
   ```

### Smart Contract Deployment

1. **Deploy to Polygon:**
   ```bash
   cd contract_deployer
   npm install
   npx hardhat run scripts/deploy.js --network polygon
   ```

2. **Update contract addresses in configuration files**

## 🎯 Certificate Types

| Type | Name | Description | Price (MATIC) | Rarity |
|------|------|-------------|---------------|---------|
| K | Knowledge | Basic certification | 0.01 | Basic |
| H | Honor | Advanced certification | 0.05 | Advanced |
| E | Elite | Premium certification | 0.1 | Premium |
| L | Legacy | Ultimate certification | 0.25 | Ultimate |

## 🔐 Security Features

- **Rate Limiting**: API request throttling
- **Input Validation**: Comprehensive data validation
- **Helmet Security**: HTTP security headers
- **CORS Protection**: Cross-origin request handling
- **Error Handling**: Secure error responses
- **Logging**: Comprehensive audit trails

## 🌐 API Endpoints

### Minting
- `POST /api/mint` - Mint new certificate NFT
- `GET /api/mint/types` - Get available certificate types
- `GET /api/mint/status/:tokenId` - Check minting status

### NFT Management
- `GET /api/nft/:tokenId` - Get NFT details
- `GET /api/nft` - List NFTs with pagination
- `PUT /api/nft/:tokenId` - Update NFT metadata

### Export
- `POST /api/export/pdf` - Generate PDF certificates
- `POST /api/export/csv` - Generate CSV reports

## 🔗 Web3 Integration

### MetaMask Connection
```javascript
import { useWallet } from './web3/hooks/useWallet';

function App() {
  const { address, chainId, connect, disconnect } = useWallet();

  return (
    <div>
      {!address ? (
        <button onClick={connect}>Connect MetaMask</button>
      ) : (
        <div>Connected: {address}</div>
      )}
    </div>
  );
}
```

### Minting Process
```javascript
import { mintNFT } from './services/nftService';

const certificateData = {
  type: 'E',
  recipientName: 'John Doe',
  recipientAddress: '0x...',
  issuerName: 'CertSig Elite',
  courseName: 'Advanced Blockchain',
  completionDate: '2025-01-15',
  grade: 'A+'
};

const result = await mintNFT(certificateData);
```

## 📊 Monitoring & Analytics

- **System Health**: `/health` endpoint
- **Performance Metrics**: Built-in monitoring
- **Transaction Tracking**: Complete blockchain transaction logs
- **Error Reporting**: Comprehensive error handling and logging

## 🚀 Deployment

### Docker Deployment
```bash
# Build and run with Docker Compose
docker-compose up --build
```

### Production Environment
```bash
# Backend
npm run build
npm start

# Frontend
npm run build
npm run serve
```

## 📝 Development

### Testing
```bash
# Backend tests
cd backend
npm test

# Frontend tests
cd frontend
npm test
```

### Code Quality
```bash
# Linting
npm run lint

# Type checking (if using TypeScript)
npm run type-check
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 📄 License

MIT License - see LICENSE file for details.

## 🆘 Support

For support, email support@certsig.elite or join our Discord community.

---

**Built with ❤️ for the future of digital certification**