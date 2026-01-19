/*
 * Copyright (c) Velocity BPA, LLC
 * Licensed under the Business Source License 1.1
 * Commercial use requires a separate commercial license.
 * See LICENSE file for details.
 */

import { IExecuteFunctions, INodeProperties } from 'n8n-workflow';
import { squidApiRequest } from '../../utils/apiHelpers';
import { NetworkType } from '../../constants/endpoints';

export const squidOperations: INodeProperties[] = [
  {
    displayName: 'Operation',
    name: 'operation',
    type: 'options',
    noDataExpression: true,
    displayOptions: { show: { resource: ['squid'] } },
    options: [
      { name: 'Get Route', value: 'getRoute', description: 'Get swap route and quote' },
      { name: 'Get Chains', value: 'getChains', description: 'Get supported chains' },
      { name: 'Get Tokens', value: 'getTokens', description: 'Get supported tokens' },
      { name: 'Get Status', value: 'getStatus', description: 'Get transaction status' },
    ],
    default: 'getRoute',
  },
];

export const squidFields: INodeProperties[] = [
  {
    displayName: 'From Chain ID',
    name: 'fromChain',
    type: 'string',
    required: true,
    displayOptions: { show: { resource: ['squid'], operation: ['getRoute'] } },
    default: '1',
    description: 'Source chain ID (e.g., 1 for Ethereum)',
  },
  {
    displayName: 'To Chain ID',
    name: 'toChain',
    type: 'string',
    required: true,
    displayOptions: { show: { resource: ['squid'], operation: ['getRoute'] } },
    default: '137',
    description: 'Destination chain ID (e.g., 137 for Polygon)',
  },
  {
    displayName: 'From Token Address',
    name: 'fromToken',
    type: 'string',
    required: true,
    displayOptions: { show: { resource: ['squid'], operation: ['getRoute'] } },
    default: '0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE',
    description: 'Source token address',
  },
  {
    displayName: 'To Token Address',
    name: 'toToken',
    type: 'string',
    required: true,
    displayOptions: { show: { resource: ['squid'], operation: ['getRoute'] } },
    default: '0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE',
    description: 'Destination token address',
  },
  {
    displayName: 'Amount',
    name: 'fromAmount',
    type: 'string',
    required: true,
    displayOptions: { show: { resource: ['squid'], operation: ['getRoute'] } },
    default: '1000000000000000000',
    description: 'Amount in wei',
  },
  {
    displayName: 'From Address',
    name: 'fromAddress',
    type: 'string',
    required: true,
    displayOptions: { show: { resource: ['squid'], operation: ['getRoute'] } },
    default: '',
    placeholder: '0x...',
    description: 'Sender address',
  },
  {
    displayName: 'To Address',
    name: 'toAddress',
    type: 'string',
    required: true,
    displayOptions: { show: { resource: ['squid'], operation: ['getRoute'] } },
    default: '',
    placeholder: '0x...',
    description: 'Recipient address',
  },
  {
    displayName: 'Slippage (%)',
    name: 'slippage',
    type: 'number',
    displayOptions: { show: { resource: ['squid'], operation: ['getRoute'] } },
    default: 1,
    description: 'Slippage tolerance percentage',
  },
  {
    displayName: 'Transaction ID',
    name: 'transactionId',
    type: 'string',
    required: true,
    displayOptions: { show: { resource: ['squid'], operation: ['getStatus'] } },
    default: '',
    description: 'The transaction ID to check status',
  },
  {
    displayName: 'Chain ID Filter',
    name: 'chainIdFilter',
    type: 'string',
    displayOptions: { show: { resource: ['squid'], operation: ['getTokens'] } },
    default: '',
    description: 'Optional chain ID to filter tokens',
  },
];

export async function executeSquidOperation(
  this: IExecuteFunctions,
  operation: string,
  network: NetworkType,
  index: number,
): Promise<unknown> {
  switch (operation) {
    case 'getRoute': {
      const params = {
        fromChain: this.getNodeParameter('fromChain', index) as string,
        toChain: this.getNodeParameter('toChain', index) as string,
        fromToken: this.getNodeParameter('fromToken', index) as string,
        toToken: this.getNodeParameter('toToken', index) as string,
        fromAmount: this.getNodeParameter('fromAmount', index) as string,
        fromAddress: this.getNodeParameter('fromAddress', index) as string,
        toAddress: this.getNodeParameter('toAddress', index) as string,
        slippage: this.getNodeParameter('slippage', index, 1) as number,
      };
      return squidApiRequest.call(this, '/v1/route', network, { params });
    }

    case 'getChains':
      return squidApiRequest.call(this, '/v1/chains', network);

    case 'getTokens': {
      const chainId = this.getNodeParameter('chainIdFilter', index, '') as string;
      const params = chainId ? { chainId } : undefined;
      return squidApiRequest.call(this, '/v1/tokens', network, { params });
    }

    case 'getStatus': {
      const transactionId = this.getNodeParameter('transactionId', index) as string;
      return squidApiRequest.call(this, '/v1/status', network, {
        params: { transactionId },
      });
    }

    default:
      throw new Error(`Unknown operation: ${operation}`);
  }
}
