# Hospital Queue Smart Contracts

This project contains Solidity smart contracts for hospital queue registration with payment features.

## Contracts

- `task1.sol` to `task9.sol`: Incremental implementations of the hospital queue contract with various features.

## UI

- `index.html`: Simple web interface to interact with the contract.
- `script.js`: JavaScript code using Web3.js to connect to MetaMask and call contract functions.

## Setup

1. Deploy one of the contracts (e.g., `task9.sol`) to a testnet or mainnet using Remix or Hardhat.
2. Update `contractAddress` in `script.js` with the deployed address.
3. Open `index.html` in a browser with MetaMask installed.
4. Connect wallet and register for the queue by sending ETH.

## Requirements

- MetaMask or compatible Web3 wallet.
- Access to Ethereum network.

## GitHub

To upload to GitHub:
1. Create a repo under Davronbekova account.
2. Add remote: `git remote add origin https://github.com/Davronbekova/repo-name.git`
3. Push: `git push -u origin master`