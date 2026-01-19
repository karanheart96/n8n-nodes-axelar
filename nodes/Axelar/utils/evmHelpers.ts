/*
 * Copyright (c) Velocity BPA, LLC
 * Licensed under the Business Source License 1.1
 * Commercial use requires a separate commercial license.
 * See LICENSE file for details.
 */

import { ethers } from 'ethers';
import { GATEWAY_ABI, ERC20_ABI } from '../constants/abis';

export function getProvider(rpcUrl: string): ethers.JsonRpcProvider {
  return new ethers.JsonRpcProvider(rpcUrl);
}

export function getSigner(privateKey: string, provider: ethers.JsonRpcProvider): ethers.Wallet {
  return new ethers.Wallet(privateKey, provider);
}

export function getGatewayContract(
  gatewayAddress: string,
  signerOrProvider: ethers.Wallet | ethers.JsonRpcProvider,
): ethers.Contract {
  return new ethers.Contract(gatewayAddress, GATEWAY_ABI, signerOrProvider);
}

export function getErc20Contract(
  tokenAddress: string,
  signerOrProvider: ethers.Wallet | ethers.JsonRpcProvider,
): ethers.Contract {
  return new ethers.Contract(tokenAddress, ERC20_ABI, signerOrProvider);
}

export async function getTokenBalance(
  tokenAddress: string,
  walletAddress: string,
  provider: ethers.JsonRpcProvider,
): Promise<bigint> {
  const contract = getErc20Contract(tokenAddress, provider);
  return await contract.balanceOf(walletAddress);
}

export async function getTokenDecimals(
  tokenAddress: string,
  provider: ethers.JsonRpcProvider,
): Promise<number> {
  const contract = getErc20Contract(tokenAddress, provider);
  return await contract.decimals();
}
