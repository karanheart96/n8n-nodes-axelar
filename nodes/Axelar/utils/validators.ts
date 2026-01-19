/*
 * Copyright (c) Velocity BPA, LLC
 * Licensed under the Business Source License 1.1
 * Commercial use requires a separate commercial license.
 * See LICENSE file for details.
 */

import { ethers } from 'ethers';

export function isValidEvmAddress(address: string): boolean {
  try {
    return ethers.isAddress(address);
  } catch {
    return false;
  }
}

export function isValidTxHash(hash: string): boolean {
  return /^0x[a-fA-F0-9]{64}$/.test(hash);
}

export function isValidAxelarAddress(address: string): boolean {
  return /^axelar[a-z0-9]{39}$/.test(address);
}

export function isValidCosmosAddress(address: string, prefix?: string): boolean {
  if (prefix) {
    return new RegExp(`^${prefix}[a-z0-9]{39}$`).test(address);
  }
  return /^[a-z]+[a-z0-9]{39,}$/.test(address);
}

export function validateAddress(address: string, chainType: 'evm' | 'cosmos'): boolean {
  if (chainType === 'evm') {
    return isValidEvmAddress(address);
  }
  return isValidCosmosAddress(address);
}
