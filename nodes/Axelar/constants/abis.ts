/*
 * Copyright (c) Velocity BPA, LLC
 * Licensed under the Business Source License 1.1
 * Commercial use requires a separate commercial license.
 * See LICENSE file for details.
 */

export const GATEWAY_ABI = [
  'function sendToken(string destinationChain, string destinationAddress, string symbol, uint256 amount) external',
  'function callContract(string destinationChain, string contractAddress, bytes payload) external',
  'function callContractWithToken(string destinationChain, string contractAddress, bytes payload, string symbol, uint256 amount) external',
  'function validateContractCall(bytes32 commandId, string sourceChain, string sourceAddress, bytes32 payloadHash) external returns (bool)',
  'function isContractCallApproved(bytes32 commandId, string sourceChain, string sourceAddress, address contractAddress, bytes32 payloadHash) external view returns (bool)',
  'event ContractCall(address indexed sender, string destinationChain, string destinationContractAddress, bytes32 indexed payloadHash, bytes payload)',
  'event ContractCallWithToken(address indexed sender, string destinationChain, string destinationContractAddress, bytes32 indexed payloadHash, bytes payload, string symbol, uint256 amount)',
];

export const ERC20_ABI = [
  'function name() view returns (string)',
  'function symbol() view returns (string)',
  'function decimals() view returns (uint8)',
  'function totalSupply() view returns (uint256)',
  'function balanceOf(address owner) view returns (uint256)',
  'function allowance(address owner, address spender) view returns (uint256)',
  'function approve(address spender, uint256 value) returns (bool)',
  'function transfer(address to, uint256 value) returns (bool)',
  'function transferFrom(address from, address to, uint256 value) returns (bool)',
];

export const ITS_ABI = [
  'function interchainTokenId(address deployer, bytes32 salt) external pure returns (bytes32)',
  'function tokenManagerAddress(bytes32 tokenId) external view returns (address)',
  'function interchainTokenAddress(bytes32 tokenId) external view returns (address)',
  'function deployTokenManager(bytes32 salt, string destinationChain, uint256 tokenManagerType, bytes params, uint256 gasValue) external payable',
  'function deployInterchainToken(bytes32 salt, string destinationChain, string name, string symbol, uint8 decimals, bytes minter, uint256 gasValue) external payable',
  'function interchainTransfer(bytes32 tokenId, string destinationChain, bytes destinationAddress, uint256 amount, bytes metadata, uint256 gasValue) external payable',
];
