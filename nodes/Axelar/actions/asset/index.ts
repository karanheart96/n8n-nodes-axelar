/*
 * Copyright (c) Velocity BPA, LLC
 * Licensed under the Business Source License 1.1
 * Commercial use requires a separate commercial license.
 * See LICENSE file for details.
 */

import { IExecuteFunctions, INodeProperties } from 'n8n-workflow';
import { axelarscanApiRequest } from '../../utils/apiHelpers';
import { NetworkType } from '../../constants/endpoints';
import { COMMON_ASSETS } from '../../constants/assets';

export const assetOperations: INodeProperties[] = [
  {
    displayName: 'Operation',
    name: 'operation',
    type: 'options',
    noDataExpression: true,
    displayOptions: { show: { resource: ['asset'] } },
    options: [
      { name: 'Get All Assets', value: 'getAll', description: 'Get all supported assets' },
      { name: 'Get Asset Info', value: 'getInfo', description: 'Get specific asset information' },
      { name: 'Get Asset Price', value: 'getPrice', description: 'Get asset price' },
      { name: 'Get Supply', value: 'getSupply', description: 'Get asset supply data' },
    ],
    default: 'getAll',
  },
];

export const assetFields: INodeProperties[] = [
  {
    displayName: 'Asset',
    name: 'asset',
    type: 'options',
    options: COMMON_ASSETS,
    required: true,
    displayOptions: { show: { resource: ['asset'], operation: ['getInfo', 'getPrice', 'getSupply'] } },
    default: 'uusdc',
  },
];

export async function executeAssetOperation(
  this: IExecuteFunctions,
  operation: string,
  network: NetworkType,
  index: number,
): Promise<unknown> {
  switch (operation) {
    case 'getAll':
      return axelarscanApiRequest.call(this, '/assets', network);

    case 'getInfo': {
      const asset = this.getNodeParameter('asset', index) as string;
      return axelarscanApiRequest.call(this, `/asset/${asset}`, network);
    }

    case 'getPrice': {
      const asset = this.getNodeParameter('asset', index) as string;
      return axelarscanApiRequest.call(this, `/asset/${asset}/price`, network);
    }

    case 'getSupply': {
      const asset = this.getNodeParameter('asset', index) as string;
      return axelarscanApiRequest.call(this, `/asset/${asset}/supply`, network);
    }

    default:
      throw new Error(`Unknown operation: ${operation}`);
  }
}
