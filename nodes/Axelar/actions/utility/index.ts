/*
 * Copyright (c) Velocity BPA, LLC
 * Licensed under the Business Source License 1.1
 * Commercial use requires a separate commercial license.
 * See LICENSE file for details.
 */

import { IExecuteFunctions, INodeProperties } from 'n8n-workflow';
import { axelarscanApiRequest, lcdApiRequest } from '../../utils/apiHelpers';
import { NetworkType } from '../../constants/endpoints';

export const utilityOperations: INodeProperties[] = [
  {
    displayName: 'Operation',
    name: 'operation',
    type: 'options',
    noDataExpression: true,
    displayOptions: { show: { resource: ['utility'] } },
    options: [
      { name: 'Get Network Status', value: 'getNetworkStatus', description: 'Get Axelar network status' },
      { name: 'Get Latest Block', value: 'getLatestBlock', description: 'Get latest block information' },
      { name: 'Get Block', value: 'getBlock', description: 'Get specific block by height' },
      { name: 'Search', value: 'search', description: 'Search transactions, addresses, or hashes' },
      { name: 'Get Statistics', value: 'getStats', description: 'Get network statistics' },
    ],
    default: 'getNetworkStatus',
  },
];

export const utilityFields: INodeProperties[] = [
  {
    displayName: 'Block Height',
    name: 'blockHeight',
    type: 'number',
    required: true,
    displayOptions: { show: { resource: ['utility'], operation: ['getBlock'] } },
    default: 0,
  },
  {
    displayName: 'Search Query',
    name: 'searchQuery',
    type: 'string',
    required: true,
    displayOptions: { show: { resource: ['utility'], operation: ['search'] } },
    default: '',
    placeholder: 'Transaction hash, address, or block height',
  },
];

export async function executeUtilityOperation(
  this: IExecuteFunctions,
  operation: string,
  network: NetworkType,
  index: number,
): Promise<unknown> {
  switch (operation) {
    case 'getNetworkStatus':
      return axelarscanApiRequest.call(this, '/status', network);

    case 'getLatestBlock':
      return lcdApiRequest.call(this, '/cosmos/base/tendermint/v1beta1/blocks/latest', network);

    case 'getBlock': {
      const height = this.getNodeParameter('blockHeight', index) as number;
      return lcdApiRequest.call(this, `/cosmos/base/tendermint/v1beta1/blocks/${height}`, network);
    }

    case 'search': {
      const query = this.getNodeParameter('searchQuery', index) as string;
      return axelarscanApiRequest.call(this, '/search', network, {
        params: { q: query },
      });
    }

    case 'getStats':
      return axelarscanApiRequest.call(this, '/stats', network);

    default:
      throw new Error(`Unknown operation: ${operation}`);
  }
}
