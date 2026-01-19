/*
 * Copyright (c) Velocity BPA, LLC
 * Licensed under the Business Source License 1.1
 * Commercial use requires a separate commercial license.
 * See LICENSE file for details.
 */

import { IExecuteFunctions, ILoadOptionsFunctions } from 'n8n-workflow';
import { gmpApiRequest } from '../utils/apiHelpers';
import { NetworkType } from '../constants/endpoints';

export interface GmpMessage {
  id: string;
  status: string;
  source_chain: string;
  destination_chain: string;
  source_address: string;
  destination_address: string;
  amount?: string;
  symbol?: string;
  created_at: string;
}

export async function getGmpStatus(
  this: IExecuteFunctions | ILoadOptionsFunctions,
  txHash: string,
  network: NetworkType = 'mainnet',
): Promise<unknown> {
  return gmpApiRequest.call(this, `/gmp/${txHash}`, network);
}

export async function searchGmpMessages(
  this: IExecuteFunctions | ILoadOptionsFunctions,
  params: {
    sourceChain?: string;
    destinationChain?: string;
    status?: string;
    from?: number;
    size?: number;
  },
  network: NetworkType = 'mainnet',
): Promise<unknown> {
  return gmpApiRequest.call(this, '/gmp/searchGMP', network, {
    method: 'POST',
    body: params,
  });
}

export async function estimateGasFee(
  this: IExecuteFunctions | ILoadOptionsFunctions,
  sourceChain: string,
  destinationChain: string,
  gasLimit: number,
  network: NetworkType = 'mainnet',
): Promise<unknown> {
  return gmpApiRequest.call(this, '/gmp/estimateGasFee', network, {
    params: {
      sourceChain,
      destinationChain,
      gasLimit,
    },
  });
}

export async function getGmpStatistics(
  this: IExecuteFunctions | ILoadOptionsFunctions,
  network: NetworkType = 'mainnet',
): Promise<unknown> {
  return gmpApiRequest.call(this, '/gmp/stats', network);
}
