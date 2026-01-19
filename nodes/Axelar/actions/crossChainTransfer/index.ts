/*
 * Copyright (c) Velocity BPA, LLC
 * Licensed under the Business Source License 1.1
 * Commercial use requires a separate commercial license.
 * See LICENSE file for details.
 */

import { IExecuteFunctions, INodeProperties } from 'n8n-workflow';
import { axelarscanApiRequest, gmpApiRequest } from '../../utils/apiHelpers';
import { NetworkType } from '../../constants/endpoints';
import { ALL_CHAINS } from '../../constants/chains';

export const crossChainTransferOperations: INodeProperties[] = [
  {
    displayName: 'Operation',
    name: 'operation',
    type: 'options',
    noDataExpression: true,
    displayOptions: { show: { resource: ['crossChainTransfer'] } },
    options: [
      { name: 'Get Transfer Status', value: 'getStatus', description: 'Get cross-chain transfer status' },
      { name: 'Search Transfers', value: 'searchTransfers', description: 'Search cross-chain transfers' },
      { name: 'Get Transfer History', value: 'getHistory', description: 'Get transfer history for address' },
      { name: 'Estimate Fee', value: 'estimateFee', description: 'Estimate cross-chain transfer fee' },
    ],
    default: 'getStatus',
  },
];

export const crossChainTransferFields: INodeProperties[] = [
  {
    displayName: 'Transaction Hash',
    name: 'txHash',
    type: 'string',
    required: true,
    displayOptions: { show: { resource: ['crossChainTransfer'], operation: ['getStatus'] } },
    default: '',
    placeholder: '0x...',
  },
  {
    displayName: 'Address',
    name: 'address',
    type: 'string',
    required: true,
    displayOptions: { show: { resource: ['crossChainTransfer'], operation: ['getHistory'] } },
    default: '',
    placeholder: '0x... or axelar1...',
  },
  {
    displayName: 'Source Chain',
    name: 'sourceChain',
    type: 'options',
    options: ALL_CHAINS,
    displayOptions: { show: { resource: ['crossChainTransfer'], operation: ['searchTransfers', 'estimateFee'] } },
    default: 'ethereum',
  },
  {
    displayName: 'Destination Chain',
    name: 'destinationChain',
    type: 'options',
    options: ALL_CHAINS,
    displayOptions: { show: { resource: ['crossChainTransfer'], operation: ['searchTransfers', 'estimateFee'] } },
    default: 'polygon',
  },
  {
    displayName: 'Limit',
    name: 'limit',
    type: 'number',
    displayOptions: { show: { resource: ['crossChainTransfer'], operation: ['searchTransfers', 'getHistory'] } },
    default: 10,
  },
];

export async function executeCrossChainTransferOperation(
  this: IExecuteFunctions,
  operation: string,
  network: NetworkType,
  index: number,
): Promise<unknown> {
  switch (operation) {
    case 'getStatus': {
      const txHash = this.getNodeParameter('txHash', index) as string;
      return axelarscanApiRequest.call(this, `/transfer/${txHash}`, network);
    }

    case 'searchTransfers': {
      const sourceChain = this.getNodeParameter('sourceChain', index, '') as string;
      const destinationChain = this.getNodeParameter('destinationChain', index, '') as string;
      const limit = this.getNodeParameter('limit', index, 10) as number;

      return axelarscanApiRequest.call(this, '/transfers', network, {
        params: { sourceChain, destinationChain, size: limit },
      });
    }

    case 'getHistory': {
      const address = this.getNodeParameter('address', index) as string;
      const limit = this.getNodeParameter('limit', index, 10) as number;

      return axelarscanApiRequest.call(this, `/transfers/address/${address}`, network, {
        params: { size: limit },
      });
    }

    case 'estimateFee': {
      const sourceChain = this.getNodeParameter('sourceChain', index) as string;
      const destinationChain = this.getNodeParameter('destinationChain', index) as string;

      return gmpApiRequest.call(this, '/estimateGasFee', network, {
        params: { sourceChain, destinationChain, gasLimit: 200000 },
      });
    }

    default:
      throw new Error(`Unknown operation: ${operation}`);
  }
}
