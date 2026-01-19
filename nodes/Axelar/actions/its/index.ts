/*
 * Copyright (c) Velocity BPA, LLC
 * Licensed under the Business Source License 1.1
 * Commercial use requires a separate commercial license.
 * See LICENSE file for details.
 */

import { IExecuteFunctions, INodeProperties } from 'n8n-workflow';
import { axelarscanApiRequest } from '../../utils/apiHelpers';
import { NetworkType } from '../../constants/endpoints';
import { ALL_CHAINS } from '../../constants/chains';

export const itsOperations: INodeProperties[] = [
  {
    displayName: 'Operation',
    name: 'operation',
    type: 'options',
    noDataExpression: true,
    displayOptions: { show: { resource: ['its'] } },
    options: [
      { name: 'Get Token Info', value: 'getTokenInfo', description: 'Get interchain token information' },
      { name: 'Get Token Manager', value: 'getTokenManager', description: 'Get token manager details' },
      { name: 'Search Transfers', value: 'searchTransfers', description: 'Search ITS transfers' },
      { name: 'Get Deployments', value: 'getDeployments', description: 'Get token deployments' },
    ],
    default: 'getTokenInfo',
  },
];

export const itsFields: INodeProperties[] = [
  {
    displayName: 'Token ID',
    name: 'tokenId',
    type: 'string',
    required: true,
    displayOptions: { show: { resource: ['its'], operation: ['getTokenInfo', 'getTokenManager'] } },
    default: '',
    placeholder: '0x...',
    description: 'The interchain token ID',
  },
  {
    displayName: 'Source Chain',
    name: 'sourceChain',
    type: 'options',
    options: ALL_CHAINS,
    displayOptions: { show: { resource: ['its'], operation: ['searchTransfers'] } },
    default: 'ethereum',
  },
  {
    displayName: 'Destination Chain',
    name: 'destinationChain',
    type: 'options',
    options: ALL_CHAINS,
    displayOptions: { show: { resource: ['its'], operation: ['searchTransfers'] } },
    default: 'polygon',
  },
  {
    displayName: 'Limit',
    name: 'limit',
    type: 'number',
    displayOptions: { show: { resource: ['its'], operation: ['searchTransfers', 'getDeployments'] } },
    default: 10,
  },
];

export async function executeItsOperation(
  this: IExecuteFunctions,
  operation: string,
  network: NetworkType,
  index: number,
): Promise<unknown> {
  switch (operation) {
    case 'getTokenInfo': {
      const tokenId = this.getNodeParameter('tokenId', index) as string;
      return axelarscanApiRequest.call(this, `/its/token/${tokenId}`, network);
    }

    case 'getTokenManager': {
      const tokenId = this.getNodeParameter('tokenId', index) as string;
      return axelarscanApiRequest.call(this, `/its/token-manager/${tokenId}`, network);
    }

    case 'searchTransfers': {
      const sourceChain = this.getNodeParameter('sourceChain', index, '') as string;
      const destinationChain = this.getNodeParameter('destinationChain', index, '') as string;
      const limit = this.getNodeParameter('limit', index, 10) as number;

      return axelarscanApiRequest.call(this, '/its/transfers', network, {
        params: { sourceChain, destinationChain, size: limit },
      });
    }

    case 'getDeployments': {
      const limit = this.getNodeParameter('limit', index, 10) as number;
      return axelarscanApiRequest.call(this, '/its/deployments', network, {
        params: { size: limit },
      });
    }

    default:
      throw new Error(`Unknown operation: ${operation}`);
  }
}
