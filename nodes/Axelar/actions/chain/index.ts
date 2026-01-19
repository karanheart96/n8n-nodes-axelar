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

export const chainOperations: INodeProperties[] = [
  {
    displayName: 'Operation',
    name: 'operation',
    type: 'options',
    noDataExpression: true,
    displayOptions: { show: { resource: ['chain'] } },
    options: [
      { name: 'Get All Chains', value: 'getAllChains', description: 'Get all supported chains' },
      { name: 'Get Chain Info', value: 'getChainInfo', description: 'Get specific chain information' },
      { name: 'Get Chain Status', value: 'getChainStatus', description: 'Get chain status and health' },
      { name: 'Get Chain Configs', value: 'getConfigs', description: 'Get chain configurations' },
    ],
    default: 'getAllChains',
  },
];

export const chainFields: INodeProperties[] = [
  {
    displayName: 'Chain',
    name: 'chain',
    type: 'options',
    options: ALL_CHAINS,
    required: true,
    displayOptions: { show: { resource: ['chain'], operation: ['getChainInfo', 'getChainStatus'] } },
    default: 'ethereum',
  },
];

export async function executeChainOperation(
  this: IExecuteFunctions,
  operation: string,
  network: NetworkType,
  index: number,
): Promise<unknown> {
  switch (operation) {
    case 'getAllChains':
      return axelarscanApiRequest.call(this, '/chains', network);

    case 'getChainInfo': {
      const chain = this.getNodeParameter('chain', index) as string;
      return axelarscanApiRequest.call(this, `/chain/${chain}`, network);
    }

    case 'getChainStatus': {
      const chain = this.getNodeParameter('chain', index) as string;
      return axelarscanApiRequest.call(this, `/chain/${chain}/status`, network);
    }

    case 'getConfigs':
      return axelarscanApiRequest.call(this, '/chains/configs', network);

    default:
      throw new Error(`Unknown operation: ${operation}`);
  }
}
