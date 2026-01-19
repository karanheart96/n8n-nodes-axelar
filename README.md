# n8n-nodes-axelar

> **[Velocity BPA Licensing Notice]**
>
> This n8n node is licensed under the Business Source License 1.1 (BSL 1.1).
>
> Use of this node by for-profit organizations in production environments requires a commercial license from Velocity BPA.
>
> For licensing information, visit https://velobpa.com/licensing or contact licensing@velobpa.com.

A comprehensive n8n community node for **Axelar Network** providing 16 resources and 60+ operations for cross-chain communication, GMP messaging, ITS token transfers, and Squid Router integration.

![Axelar](https://img.shields.io/badge/Axelar-Network-black)
![n8n](https://img.shields.io/badge/n8n-community--node-orange)
![License](https://img.shields.io/badge/license-BSL--1.1-blue)
![Node](https://img.shields.io/badge/node-%3E%3D18.0.0-green)

## Features

- **Cross-Chain Monitoring** - Track transfers across 30+ blockchain networks
- **GMP Integration** - Full General Message Passing support with status tracking and gas estimation
- **ITS Support** - Interchain Token Service for token deployments and transfers
- **Squid Router** - Cross-chain swap routing and quotes
- **Validator Data** - Comprehensive validator statistics and voting history
- **Multi-Network** - Mainnet, Testnet, and Devnet support
- **Type-Safe** - Full TypeScript implementation with strict typing

## Installation

### Community Nodes (Recommended)

1. Go to **Settings** > **Community Nodes** in your n8n instance
2. Select **Install**
3. Enter `n8n-nodes-axelar` and click **Install**

### Manual Installation

```bash
# Navigate to your n8n installation
cd ~/.n8n

# Install the package
npm install n8n-nodes-axelar

# Restart n8n
n8n start
```

### Development Installation

```bash
# Clone or extract the package
cd n8n-nodes-axelar

# Install dependencies
npm install

# Build the project
npm run build

# Create symlink to n8n custom nodes directory
mkdir -p ~/.n8n/custom
ln -s $(pwd) ~/.n8n/custom/n8n-nodes-axelar

# Restart n8n
n8n start
```

## Credentials Setup

| Credential | Required | Description |
|------------|----------|-------------|
| Axelar API | Optional | Basic API access with optional API key |
| Axelar Network | Optional | Custom LCD/RPC endpoints |
| Axelar EVM Gateway | Optional | EVM wallet for transactions |

## Resources & Operations

| Resource | Operations |
|----------|------------|
| **Account** | Get Balance, Get Delegations, Get Transactions, Get Info |
| **Amplifier** | Get Verifiers, Get Verifier Info, Get Network Status, Get Chains |
| **Asset** | Get All Assets, Get Asset Info, Get Asset Price, Get Supply |
| **Chain** | Get All Chains, Get Chain Info, Get Chain Status, Get Configs |
| **Cross-Chain Transfer** | Get Transfer Status, Search Transfers, Get Transfer History, Estimate Fee |
| **Deposit Address** | Get Deposit Address, Track Deposit, Get Recent Deposits, Verify Deposit |
| **EVM** | Get Chain Config, Get EVM Polls, Get Poll Details, Get EVM Events |
| **Gateway** | Get Gateway Address, Get Batches, Get Commands, Get Gateway Stats |
| **GMP** | Get Message Status, Search Messages, Estimate Gas Fee, Get Statistics |
| **Governance** | Get Proposals, Get Proposal, Get Votes, Get Parameters |
| **IBC** | Get Channels, Get Connections, Get Transfer Status, Get Client States |
| **ITS** | Get Token Info, Get Token Manager, Search Transfers, Get Deployments |
| **Squid Router** | Get Route, Get Chains, Get Tokens, Get Status |
| **Staking** | Get Pool Info, Get Inflation, Get Parameters, Get Rewards |
| **Utility** | Get Network Status, Get Latest Block, Get Block, Search, Get Statistics |
| **Validator** | Get All Validators, Get Validator Info, Get Uptime, Get Voting History |

## Trigger Node

The **Axelar Trigger** node monitors events in real-time:

| Trigger Type | Description |
|--------------|-------------|
| GMP Messages | Monitor General Message Passing events |
| Cross-Chain Transfers | Monitor cross-chain token transfers |
| ITS Transfers | Monitor Interchain Token Service transfers |

Filter by source chain, destination chain, and status.

## Supported Chains

### EVM Chains (16)
Ethereum, Polygon, Avalanche, Arbitrum, Optimism, Base, BNB Chain, Fantom, Moonbeam, Celo, Kava, Filecoin, Linea, Scroll, Mantle, Blast

### Cosmos Chains (16)
Axelar, Osmosis, Cosmos Hub, Juno, Secret, Kujira, Sei, Terra, Injective, Evmos, Crescent, Stargaze, Fetch.ai, Agoric, Akash, Persistence

## Usage Examples

### Monitor GMP Messages

```json
{
  "nodes": [
    {
      "name": "Axelar Trigger",
      "type": "n8n-nodes-axelar.axelarTrigger",
      "parameters": {
        "network": "mainnet",
        "triggerType": "gmpMessages",
        "sourceChain": "ethereum",
        "destinationChain": "polygon"
      }
    }
  ]
}
```

### Get Cross-Chain Transfer Status

```json
{
  "nodes": [
    {
      "name": "Axelar",
      "type": "n8n-nodes-axelar.axelar",
      "parameters": {
        "network": "mainnet",
        "resource": "crossChainTransfer",
        "operation": "getStatus",
        "txHash": "0x..."
      }
    }
  ]
}
```

## Development

```bash
# Install dependencies
npm install

# Build
npm run build

# Run tests
npm test

# Run tests with coverage
npm run test:coverage

# Lint
npm run lint

# Format code
npm run format
```

## Author

**Velocity BPA**
- Website: [velobpa.com](https://velobpa.com)
- GitHub: [Velocity-BPA](https://github.com/Velocity-BPA)

## Licensing

This n8n community node is licensed under the **Business Source License 1.1**.

### Free Use
Permitted for personal, educational, research, and internal business use.

### Commercial Use
Use of this node within any SaaS, PaaS, hosted platform, managed service, or paid automation offering requires a commercial license.

For licensing inquiries: **licensing@velobpa.com**

See [LICENSE](LICENSE), [COMMERCIAL_LICENSE.md](COMMERCIAL_LICENSE.md), and [LICENSING_FAQ.md](LICENSING_FAQ.md) for details.

## Contributing

Contributions are welcome! Please:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## Support

- [Axelar Documentation](https://docs.axelar.dev/)
- [Axelar Developer Portal](https://axelar.dev/)
- [n8n Documentation](https://docs.n8n.io/)
- [n8n Community Nodes](https://docs.n8n.io/integrations/community-nodes/)

## Acknowledgments

- [Axelar Network](https://axelar.network/) for the cross-chain infrastructure
- [n8n](https://n8n.io/) for the workflow automation platform
- [Squid Router](https://squidrouter.com/) for cross-chain routing
