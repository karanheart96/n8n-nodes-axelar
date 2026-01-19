/*
 * Copyright (c) Velocity BPA, LLC
 * Licensed under the Business Source License 1.1
 * Commercial use requires a separate commercial license.
 * See LICENSE file for details.
 */

import { IExecuteFunctions, ILoadOptionsFunctions } from 'n8n-workflow';
import { squidApiRequest } from '../utils/apiHelpers';
import { NetworkType } from '../constants/endpoints';

export interface SquidRoute {
  route: {
    estimate: {
      fromAmount: string;
      toAmount: string;
      exchangeRate: string;
      aggregatePriceImpact: string;
    };
    transactionRequest?: {
      target: string;
      data: string;
      value: string;
      gasLimit: string;
    };
  };
}

export async function getSquidRoute(
  this: IExecuteFunctions | ILoadOptionsFunctions,
  params: {
    fromChain: string;
    toChain: string;
    fromToken: string;
    toToken: string;
    fromAmount: string;
    fromAddress: string;
    toAddress: string;
    slippage?: number;
  },
  network: NetworkType = 'mainnet',
): Promise<unknown> {
  return squidApiRequest.call(this, '/v1/route', network, {
    params: {
      ...params,
      slippage: params.slippage || 1,
    },
  });
}

export async function getSquidTokens(
  this: IExecuteFunctions | ILoadOptionsFunctions,
  chainId?: string,
  network: NetworkType = 'mainnet',
): Promise<unknown> {
  const params = chainId ? { chainId } : undefined;
  return squidApiRequest.call(this, '/v1/tokens', network, { params });
}

export async function getSquidChains(
  this: IExecuteFunctions | ILoadOptionsFunctions,
  network: NetworkType = 'mainnet',
): Promise<unknown> {
  return squidApiRequest.call(this, '/v1/chains', network);
}

export async function getSquidStatus(
  this: IExecuteFunctions | ILoadOptionsFunctions,
  transactionId: string,
  network: NetworkType = 'mainnet',
): Promise<unknown> {
  return squidApiRequest.call(this, `/v1/status`, network, {
    params: { transactionId },
  });
}
