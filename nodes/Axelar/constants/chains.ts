/*
 * Copyright (c) Velocity BPA, LLC
 * Licensed under the Business Source License 1.1
 * Commercial use requires a separate commercial license.
 * See LICENSE file for details.
 */

export const EVM_CHAINS: Array<{ name: string; value: string }> = [
  { name: 'Ethereum', value: 'ethereum' },
  { name: 'Polygon', value: 'polygon' },
  { name: 'Avalanche', value: 'avalanche' },
  { name: 'Arbitrum', value: 'arbitrum' },
  { name: 'Optimism', value: 'optimism' },
  { name: 'Base', value: 'base' },
  { name: 'BNB Chain', value: 'binance' },
  { name: 'Fantom', value: 'fantom' },
  { name: 'Moonbeam', value: 'moonbeam' },
  { name: 'Celo', value: 'celo' },
  { name: 'Kava', value: 'kava' },
  { name: 'Filecoin', value: 'filecoin' },
  { name: 'Linea', value: 'linea' },
  { name: 'Scroll', value: 'scroll' },
  { name: 'Mantle', value: 'mantle' },
  { name: 'Blast', value: 'blast' },
];

export const COSMOS_CHAINS: Array<{ name: string; value: string }> = [
  { name: 'Axelar', value: 'axelar' },
  { name: 'Osmosis', value: 'osmosis' },
  { name: 'Cosmos Hub', value: 'cosmoshub' },
  { name: 'Juno', value: 'juno' },
  { name: 'Secret', value: 'secret' },
  { name: 'Kujira', value: 'kujira' },
  { name: 'Sei', value: 'sei' },
  { name: 'Terra', value: 'terra' },
  { name: 'Injective', value: 'injective' },
  { name: 'Evmos', value: 'evmos' },
  { name: 'Crescent', value: 'crescent' },
  { name: 'Stargaze', value: 'stargaze' },
  { name: 'Fetch.ai', value: 'fetchai' },
  { name: 'Agoric', value: 'agoric' },
  { name: 'Akash', value: 'akash' },
  { name: 'Persistence', value: 'persistence' },
];

export const ALL_CHAINS = [...EVM_CHAINS, ...COSMOS_CHAINS];
