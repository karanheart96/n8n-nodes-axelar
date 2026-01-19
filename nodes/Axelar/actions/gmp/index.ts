/*
 * Copyright (c) Velocity BPA, LLC
 * Licensed under the Business Source License 1.1
 * Commercial use requires a separate commercial license.
 * See LICENSE file for details.
 */

import { IExecuteFunctions, INodeProperties } from 'n8n-workflow';
import { gmpApiRequest } from '../../utils/apiHelpers';
import { NetworkType } from '../../constants/endpoints';
import { ALL_CHAINS } from '../../constants/chains';

export const gmpOperations: INodeProperties[] = [
  {
    displayName: 'Operation',
    name: 'operation',
    type: 'options',
    noDataExpression: true,
    displayOptions: { show: { resource: ['gmp'] } },
    options: [
      { name: 'Get Message Status', value: 'getStatus', description: 'Get GMP message status by transaction hash' },
      { name: 'Search Messages', value: 'search', description: 'Search GMP messages with filters' },
      { name: 'Estimate Gas Fee', value: 'estimateGas', description: 'Estimate gas fee for cross-chain message' },
      { name: 'Get Statistics', value: 'getStats', description: 'Get GMP statistics' },
    ],
    default: 'getStatus',
  },
];

export const gmpFields: INodeProperties[] = [
  {
    displayName: 'Transaction Hash',
    name: 'txHash',
    type: 'string',
    required: true,
    displayOptions: { show: { resource: ['gmp'], operation: ['getStatus'] } },
    default: '',
    placeholder: '0x...',
    description: 'The transaction hash to lookup',
  },
  {
    displayName: 'Source Chain',
    name: 'sourceChain',
    type: 'options',
    options: ALL_CHAINS,
    displayOptions: { show: { resource: ['gmp'], operation: ['search', 'estimateGas'] } },
    default: 'ethereum',
  },
  {
    displayName: 'Destination Chain',
    name: 'destinationChain',
    type: 'options',
    options: ALL_CHAINS,
    displayOptions: { show: { resource: ['gmp'], operation: ['search', 'estimateGas'] } },
    default: 'polygon',
  },
  {
    displayName: 'Gas Limit',
    name: 'gasLimit',
    type: 'number',
    displayOptions: { show: { resource: ['gmp'], operation: ['estimateGas'] } },
    default: 200000,
    description: 'Gas limit for the destination chain execution',
  },
  {
    displayName: 'Status Filter',
    name: 'statusFilter',
    type: 'options',
    displayOptions: { show: { resource: ['gmp'], operation: ['search'] } },
    options: [
      { name: 'All', value: '' },
      { name: 'Called', value: 'called' },
      { name: 'Approved', value: 'approved' },
      { name: 'Executed', value: 'executed' },
      { name: 'Error', value: 'error' },
    ],
    default: '',
  },
  {
    displayName: 'Limit',
    name: 'limit',
    type: 'number',
    displayOptions: { show: { resource: ['gmp'], operation: ['search'] } },
    default: 10,
    description: 'Maximum number of results to return',
  },
];

export async function executeGmpOperation(
  this: IExecuteFunctions,
  operation: string,
  network: NetworkType,
  index: number,
): Promise<unknown> {
  switch (operation) {
    case 'getStatus': {
      const txHash = this.getNodeParameter('txHash', index) as string;
      return gmpApiRequest.call(this, `/?txHash=${txHash}`, network);
    }

    case 'search': {
      const sourceChain = this.getNodeParameter('sourceChain', index, '') as string;
      const destinationChain = this.getNodeParameter('destinationChain', index, '') as string;
      const statusFilter = this.getNodeParameter('statusFilter', index, '') as string;
      const limit = this.getNodeParameter('limit', index, 10) as number;

      const params: Record<string, unknown> = { size: limit };
      if (sourceChain) params.sourceChain = sourceChain;
      if (destinationChain) params.destinationChain = destinationChain;
      if (statusFilter) params.status = statusFilter;

      return gmpApiRequest.call(this, '/searchGMP', network, {
        method: 'POST',
        body: params,
      });
    }

    case 'estimateGas': {
      const sourceChain = this.getNodeParameter('sourceChain', index) as string;
      const destinationChain = this.getNodeParameter('destinationChain', index) as string;
      const gasLimit = this.getNodeParameter('gasLimit', index) as number;

      return gmpApiRequest.call(this, '/estimateGasFee', network, {
        params: { sourceChain, destinationChain, gasLimit },
      });
    }

    case 'getStats':
      return gmpApiRequest.call(this, '/stats', network);

    default:
      throw new Error(`Unknown operation: ${operation}`);
  }
}
