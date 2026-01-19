/*
 * Copyright (c) Velocity BPA, LLC
 * Licensed under the Business Source License 1.1
 * Commercial use requires a separate commercial license.
 * See LICENSE file for details.
 */

import { IExecuteFunctions } from 'n8n-workflow';
import { NetworkType } from '../constants/endpoints';

export interface TransportConfig {
  network: NetworkType;
  credentials?: {
    apiKey?: string;
    privateKey?: string;
    rpcUrl?: string;
  };
}

export function getTransportConfig(
  executeFunctions: IExecuteFunctions,
): TransportConfig {
  const network = executeFunctions.getNodeParameter('network', 0, 'mainnet') as NetworkType;
  
  return {
    network,
  };
}
