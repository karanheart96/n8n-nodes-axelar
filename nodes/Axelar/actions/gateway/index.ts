/*
 * Copyright (c) Velocity BPA, LLC
 * Licensed under the Business Source License 1.1
 * Commercial use requires a separate commercial license.
 * See LICENSE file for details.
 */

import { IExecuteFunctions, INodeProperties } from 'n8n-workflow';
import { axelarscanApiRequest } from '../../utils/apiHelpers';
import { NetworkType } from '../../constants/endpoints';
import { EVM_CHAINS } from '../../constants/chains';

export const gatewayOperations: INodeProperties[] = [
  {
    displayName: 'Operation',
    name: 'operation',
    type: 'options',
    noDataExpression: true,
    displayOptions: { show: { resource: ['gateway'] } },
    options: [
      { name: 'Get Gateway Address', value: 'getAddress', description: 'Get gateway contract address for chain' },
      { name: 'Get Batches', value: 'getBatches', description: 'Get gateway batches' },
      { name: 'Get Commands', value: 'getCommands', description: 'Get gateway commands' },
      { name: 'Get Gateway Stats', value: 'getStats', description: 'Get gateway statistics' },
    ],
    default: 'getAddress',
  },
];

export const gatewayFields: INodeProperties[] = [
  {
    displayName: 'Chain',
    name: 'chain',
    type: 'options',
    options: EVM_CHAINS,
    required: true,
    displayOptions: { show: { resource: ['gateway'], operation: ['getAddress', 'getBatches', 'getCommands'] } },
    default: 'ethereum',
  },
  {
    displayName: 'Limit',
    name: 'limit',
    type: 'number',
    displayOptions: { show: { resource: ['gateway'], operation: ['getBatches', 'getCommands'] } },
    default: 10,
  },
];

export async function executeGatewayOperation(
  this: IExecuteFunctions,
  operation: string,
  network: NetworkType,
  index: number,
): Promise<unknown> {
  switch (operation) {
    case 'getAddress': {
      const chain = this.getNodeParameter('chain', index) as string;
      return axelarscanApiRequest.call(this, `/gateway/${chain}`, network);
    }

    case 'getBatches': {
      const chain = this.getNodeParameter('chain', index) as string;
      const limit = this.getNodeParameter('limit', index, 10) as number;
      return axelarscanApiRequest.call(this, `/gateway/${chain}/batches`, network, {
        params: { size: limit },
      });
    }

    case 'getCommands': {
      const chain = this.getNodeParameter('chain', index) as string;
      const limit = this.getNodeParameter('limit', index, 10) as number;
      return axelarscanApiRequest.call(this, `/gateway/${chain}/commands`, network, {
        params: { size: limit },
      });
    }

    case 'getStats':
      return axelarscanApiRequest.call(this, '/gateway/stats', network);

    default:
      throw new Error(`Unknown operation: ${operation}`);
  }
}
