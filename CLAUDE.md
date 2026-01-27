# CLAUDE.md - AI Assistant Guide for minter-dapp

## Project Overview

This is an **NFT Minting Decentralized Application (DAPP)** that enables users to generate, upload, and deploy NFT collections with a Web3 minting interface. Built for creating ERC-721 NFT collections with presale and public minting capabilities.

**Author:** Jesse Hall (codeSTACKr)
**Based on:** [HashLips Art Engine](https://github.com/HashLips/hashlips_art_engine)
**Blockchain Service:** [NFTPort](https://nftport.xyz)

---

## Architecture

```
minter-dapp/
├── backend/                 # Node.js - NFT generation & blockchain interaction
│   ├── src/                 # Core generation logic
│   │   ├── main.js          # Main generation engine (Canvas API)
│   │   └── config.js        # Layer configuration, metadata, NFTPort settings
│   ├── layers/              # Image layer assets for NFT generation
│   ├── utils/               # Utility scripts
│   │   ├── nftport/         # NFTPort API integrations (deploy, upload, update)
│   │   └── functions/       # Rarity calculation, OpenSea refresh
│   ├── modules/             # Custom modules (GIF generation)
│   ├── constants/           # Network and blend mode definitions
│   └── build/               # Generated output (images, JSON metadata, contracts)
│
├── frontend/                # Web3 minting interface
│   ├── index.html           # Main entry point
│   ├── js/
│   │   ├── app.js           # Main application logic (MetaMask, Web3, minting)
│   │   ├── abi.js           # Smart contract ABI
│   │   ├── constants.js     # Contract address, network, UI text
│   │   └── countdown.js     # Countdown timer logic
│   ├── css/                 # Stylesheets
│   ├── functions/           # Netlify serverless functions
│   │   └── merkleProof.js   # Whitelist verification
│   └── netlify.toml         # Netlify deployment config
│
└── README.md                # User documentation
```

---

## Technology Stack

### Backend
- **Runtime:** Node.js
- **Image Generation:** `canvas` (headless image creation)
- **Blockchain:** NFTPort API, Web3.js
- **Supported Networks:** Ethereum, Polygon, Rinkeby (testnet)
- **Storage:** IPFS (via NFTPort)

### Frontend
- **Web3 Integration:** Web3.js, MetaMask
- **Framework:** Vanilla JavaScript (no framework)
- **UI Components:** Splide.js (carousel)
- **Hosting:** Netlify (with serverless functions)

---

## Key Configuration Files

### Backend: `/backend/src/config.js`

Primary configuration file for NFT generation and contract deployment:

```javascript
// Metadata
const namePrefix = "Collection Name";
const description = "Collection description";
const baseUri = "ipfs://NewUriToReplace";

// Layer configuration - defines which layers compose the NFTs
const layerConfigurations = [
  {
    growEditionSizeTo: 5000,  // Number of NFTs to generate
    layersOrder: [
      { name: "Background" },
      { name: "Body" },
      { name: "Eyes" },
      // ... additional layers
    ],
  },
];

// NFTPort contract settings
const CHAIN = 'rinkeby';           // 'rinkeby', 'polygon', or 'ethereum'
const MAX_SUPPLY = 5000;
const MINT_PRICE = 0.01;           // in ETH/MATIC
const TOKENS_PER_MINT = 10;
```

**Required Environment Variable:** `NFTPORT_API_KEY`

### Frontend: `/frontend/js/constants.js`

Frontend configuration for the minting interface:

```javascript
const contractAddress = "0x...";   // Deployed contract address
const chain = 'rinkeby';           // Must match backend CHAIN
// UI text strings (currently in Polish for DES 2022 project)
```

---

## Development Workflow

### 1. Generate NFT Collection

```bash
cd backend
npm install

# Configure layers in src/config.js
# Place layer images in /layers/{LayerName}/

npm run generate    # Creates images in /build/images/ and metadata in /build/json/
```

**Warning:** `npm run generate` deletes the `/build` folder!

### 2. Upload to IPFS

```bash
npm run upload_files      # Upload images to IPFS
npm run upload_metadata   # Upload metadata JSON files
```

### 3. Deploy Smart Contract

```bash
npm run deploy_contract   # Deploys ERC-721 contract via NFTPort
npm run get_contract      # Retrieves contract ABI
```

### 4. Configure Frontend

1. Copy ABI from `backend/build/contract/_contract_abi.json` to `frontend/js/abi.js`
2. Update `frontend/js/constants.js` with contract address and chain
3. Deploy to Netlify

---

## Backend Commands Reference

| Command | Description |
|---------|-------------|
| `npm run generate` | Generate NFT images from layers |
| `npm run rarity` | Calculate rarity from layer files |
| `npm run rarity_md` | Calculate rarity from metadata |
| `npm run rarity_rank` | Interactive rarity ranking UI |
| `npm run preview` | Create preview image grid |
| `npm run preview_gif` | Generate preview GIF |
| `npm run update_info` | Update metadata post-generation |
| `npm run create_generic` | Create pre-reveal generic metadata |
| `npm run upload_files` | Upload images to IPFS |
| `npm run upload_metadata` | Upload metadata to IPFS |
| `npm run deploy_contract` | Deploy smart contract |
| `npm run get_contract` | Retrieve contract ABI |
| `npm run update_public_mint_start_date` | Update public mint date |
| `npm run update_presale_mint_start_date` | Update presale date |
| `npm run update_presale_whitelisted_addresses` | Add whitelist addresses |
| `npm run update_base_uri` | Update base URI (reveal NFTs) |
| `npm run refresh_os --start=1 --end=100` | Refresh OpenSea listings |

---

## Code Conventions

### Backend (Node.js)

- **File naming:** snake_case for utility scripts (e.g., `uploadFiles.js`)
- **Configuration:** All settings centralized in `src/config.js`
- **API calls:** Use `node-fetch` with retry logic via `fetchWithRetry.js`
- **Build output:** Generated files go to `/build/` directory
- **Layer naming:** Use `#` as rarity delimiter (e.g., `Rare#10.png` = 10% weight)

### Frontend (Vanilla JS)

- **No framework:** Pure JavaScript with Web3.js integration
- **DOM manipulation:** Direct DOM access via `getElementById`/`querySelector`
- **Async/await:** Used for all Web3 and API calls
- **State management:** Global variables (`window.address`, `window.contract`, `window.info`)
- **UI text:** Externalized in `constants.js` for easy localization

### Smart Contract Interaction

```javascript
// Initialize contract
window.contract = new web3.eth.Contract(abi, contractAddress);

// Read contract state
const info = await contract.methods.getInfo().call();
const mintActive = await contract.methods.mintingActive().call();

// Write transaction
await contract.methods.mint(amount).send({ from: address, value: price });
```

---

## Important Files for Modifications

| Purpose | File Path |
|---------|-----------|
| NFT generation settings | `backend/src/config.js` |
| Layer images | `backend/layers/` |
| Generation engine | `backend/src/main.js` |
| Contract deployment | `backend/utils/nftport/deployContract.js` |
| IPFS uploads | `backend/utils/nftport/uploadFiles.js`, `uploadMetas.js` |
| Frontend app logic | `frontend/js/app.js` |
| Contract ABI | `frontend/js/abi.js` |
| Frontend config | `frontend/js/constants.js` |
| Whitelist verification | `frontend/functions/merkleProof.js` |

---

## Blockchain Networks

| Chain | Chain ID | Currency | Use Case |
|-------|----------|----------|----------|
| rinkeby | 4 | ETH | Testing |
| polygon | 137 | MATIC | Production (lower fees) |
| ethereum | 1 | ETH | Production (main chain) |

---

## Build Outputs

After running generation and deployment:

```
backend/build/
├── images/          # Generated NFT images (1-N.png)
├── json/            # Metadata JSON files (1-N.json, _metadata.json)
├── genericJson/     # Pre-reveal generic metadata (if GENERIC=true)
├── ipfsMetas/       # IPFS upload responses
└── contract/        # _contract.json, _contract_abi.json
```

---

## Environment Setup

Create `.env` file in `/backend/`:

```
NFTPORT_API_KEY=your_api_key_here
```

---

## AI Assistant Guidelines

### When modifying this codebase:

1. **Configuration changes** should be made in `config.js` (backend) or `constants.js` (frontend)
2. **Layer assets** are organized by trait category in `/backend/layers/`
3. **Never commit** `.env` files or API keys
4. **Test on Rinkeby** before deploying to mainnet
5. **ABI sync** - after contract changes, update both backend contract and frontend `abi.js`

### Common tasks:

- **Add new layer:** Create folder in `/backend/layers/`, update `layerConfigurations` in `config.js`
- **Change mint price:** Update `MINT_PRICE` in `config.js`, redeploy contract
- **Update UI text:** Modify strings in `frontend/js/constants.js`
- **Add whitelist addresses:** Use `npm run update_presale_whitelisted_addresses`

### Current project state:

- Configured for **Dream Employer Summit 2022** (Polish event)
- Using **Rinkeby testnet** for testing
- Contract deployed at: `0xD0D989ebF51eA102CBf7813B03a90f15dEbe727C`
- Layers include: Event, Logo, Blip, Hand Sign, Mindset, Sustainable, AI, Time, Religion

---

## External Resources

- [NFTPort Documentation](https://docs.nftport.xyz/)
- [Web3.js Documentation](https://web3js.readthedocs.io/)
- [MetaMask Developer Docs](https://docs.metamask.io/)
- [Project Video Tutorial](https://youtu.be/cLB7u0KQFIs)
- [Discord Community](https://discord.gg/A9CnsVzzkZ)
