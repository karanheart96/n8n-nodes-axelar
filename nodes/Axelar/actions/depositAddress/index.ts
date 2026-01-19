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
import { COMMON_ASSETS } from '../../constants/assets';

export const depositAddressOperations: INodeProperties[] = [
  {
    displayName: 'Operation',
    name: 'operation',
    type: 'options',
    noDataExpression: true,
    displayOptions: { show: { resource: ['depositAddress'] } },
    options: [
      { name: 'Get Deposit Address', value: 'getDepositAddress', description: 'Get or generate deposit address' },
      { name: 'Track Deposit', value: 'trackDeposit', description: 'Track deposit address status' },
      { name: 'Get Recent Deposits', value: 'getRecent', description: 'Get recent deposits' },
      { name: 'Verify Deposit', value: 'verify', description: 'Verify a deposit' },
    ],
    default: 'getDepositAddress',
  },
];

export const depositAddressFields: INodeProperties[] = [
  {
    displayName: 'Source Chain',
    name: 'sourceChain',
    type: 'options',
    options: ALL_CHAINS,
    required: true,
    displayOptions: { show: { resource: ['depositAddress'], operation: ['getDepositAddress'] } },
    default: 'ethereum',
  },
  {
    displayName: 'Destination Chain',
    name: 'destinationChain',
    type: 'options',
    options: ALL_CHAINS,
    required: true,
    displayOptions: { show: { resource: ['depositAddress'], operation: ['getDepositAddress'] } },
    default: 'osmosis',
  },
  {
    displayName: 'Destination Address',
    name: 'destinationAddress',
    type: 'string',
    required: true,
    displayOptions: { show: { resource: ['depositAddress'], operation: ['getDepositAddress'] } },
    default: '',
    placeholder: 'osmo1... or 0x...',
  },
  {
    displayName: 'Asset',
    name: 'asset',
    type: 'options',
    options: COMMON_ASSETS,
    required: true,
    displayOptions: { show: { resource: ['depositAddress'], operation: ['getDepositAddress'] } },
    default: 'uusdc',
  },
  {
    displayName: 'Deposit Address',
    name: 'depositAddress',
    type: 'string',
    required: true,
    displayOptions: { show: { resource: ['depositAddress'], operation: ['trackDeposit', 'verify'] } },
    default: '',
    placeholder: '0x...',
  },
  {
    displayName: 'Limit',
    name: 'limit',
    type: 'number',
    displayOptions: { show: { resource: ['depositAddress'], operation: ['getRecent'] } },
    default: 10,
  },
];

export async function executeDepositAddressOperation(
  this: IExecuteFunctions,
  operation: string,
  network: NetworkType,
  index: number,
): Promise<unknown> {
  switch (operation) {
    case 'getDepositAddress': {
      const sourceChain = this.getNodeParameter('sourceChain', index) as string;
      const destinationChain = this.getNodeParameter('destinationChain', index) as string;
      const destinationAddress = this.getNodeParameter('destinationAddress', index) as string;
      const asset = this.getNodeParameter('asset', index) as string;

      return axelarscanApiRequest.call(this, '/deposit-address', network, {
        method: 'POST',
        body: { sourceChain, destinationChain, destinationAddress, asset },
      });
    }

    case 'trackDeposit': {
      const depositAddress = this.getNodeParameter('depositAddress', index) as string;
      return axelarscanApiRequest.call(this, `/deposit-address/${depositAddress}`, network);
    }

    case 'getRecent': {
      const limit = this.getNodeParameter('limit', index, 10) as number;
      return axelarscanApiRequest.call(this, '/deposit-addresses', network, {
        params: { size: limit },
      });
    }

    case 'verify': {
      const depositAddress = this.getNodeParameter('depositAddress', index) as string;
      return axelarscanApiRequest.call(this, `/deposit-address/${depositAddress}/verify`, network);
    }

    default:
      throw new Error(`Unknown operation: ${operation}`);
  }
}
