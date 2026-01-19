/*
 * Copyright (c) Velocity BPA, LLC
 * Licensed under the Business Source License 1.1
 * Commercial use requires a separate commercial license.
 * See LICENSE file for details.
 */

export const AXELAR_ENDPOINTS = {
  mainnet: {
    lcd: 'https://lcd-axelar.imperator.co',
    rpc: 'https://rpc-axelar.imperator.co',
    gmp: 'https://api.gmp.axelarscan.io',
    axelarscan: 'https://api.axelarscan.io',
    squid: 'https://api.squidrouter.com',
  },
  testnet: {
    lcd: 'https://lcd-axelar-testnet.imperator.co',
    rpc: 'https://rpc-axelar-testnet.imperator.co',
    gmp: 'https://testnet.api.gmp.axelarscan.io',
    axelarscan: 'https://testnet.api.axelarscan.io',
    squid: 'https://testnet.api.squidrouter.com',
  },
  devnet: {
    lcd: 'https://lcd-axelar-devnet.imperator.co',
    rpc: 'https://rpc-axelar-devnet.imperator.co',
    gmp: 'https://devnet.api.gmp.axelarscan.io',
    axelarscan: 'https://devnet.api.axelarscan.io',
    squid: 'https://devnet.api.squidrouter.com',
  },
};

export type NetworkType = keyof typeof AXELAR_ENDPOINTS;

export function getEndpoints(network: NetworkType) {
  return AXELAR_ENDPOINTS[network] || AXELAR_ENDPOINTS.mainnet;
}
