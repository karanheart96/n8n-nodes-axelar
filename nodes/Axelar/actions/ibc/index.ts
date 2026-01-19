/*
 * Copyright (c) Velocity BPA, LLC
 * Licensed under the Business Source License 1.1
 * Commercial use requires a separate commercial license.
 * See LICENSE file for details.
 */

import { IExecuteFunctions, INodeProperties } from 'n8n-workflow';
import { lcdApiRequest, axelarscanApiRequest } from '../../utils/apiHelpers';
import { NetworkType } from '../../constants/endpoints';

export const ibcOperations: INodeProperties[] = [
  {
    displayName: 'Operation',
    name: 'operation',
    type: 'options',
    noDataExpression: true,
    displayOptions: { show: { resource: ['ibc'] } },
    options: [
      { name: 'Get Channels', value: 'getChannels', description: 'Get IBC channels' },
      { name: 'Get Connections', value: 'getConnections', description: 'Get IBC connections' },
      { name: 'Get Transfer Status', value: 'getTransferStatus', description: 'Get IBC transfer status' },
      { name: 'Get Client States', value: 'getClientStates', description: 'Get IBC client states' },
    ],
    default: 'getChannels',
  },
];

export const ibcFields: INodeProperties[] = [
  {
    displayName: 'Transaction Hash',
    name: 'txHash',
    type: 'string',
    required: true,
    displayOptions: { show: { resource: ['ibc'], operation: ['getTransferStatus'] } },
    default: '',
  },
  {
    displayName: 'Port ID',
    name: 'portId',
    type: 'string',
    displayOptions: { show: { resource: ['ibc'], operation: ['getChannels'] } },
    default: 'transfer',
  },
];

export async function executeIbcOperation(
  this: IExecuteFunctions,
  operation: string,
  network: NetworkType,
  index: number,
): Promise<unknown> {
  switch (operation) {
    case 'getChannels': {
      const portId = this.getNodeParameter('portId', index, 'transfer') as string;
      return lcdApiRequest.call(this, `/ibc/core/channel/v1/channels`, network, {
        params: { 'pagination.limit': 100 },
      });
    }

    case 'getConnections':
      return lcdApiRequest.call(this, '/ibc/core/connection/v1/connections', network);

    case 'getTransferStatus': {
      const txHash = this.getNodeParameter('txHash', index) as string;
      return axelarscanApiRequest.call(this, `/ibc/transfer/${txHash}`, network);
    }

    case 'getClientStates':
      return lcdApiRequest.call(this, '/ibc/core/client/v1/client_states', network);

    default:
      throw new Error(`Unknown operation: ${operation}`);
  }
}
