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

export const evmOperations: INodeProperties[] = [
  {
    displayName: 'Operation',
    name: 'operation',
    type: 'options',
    noDataExpression: true,
    displayOptions: { show: { resource: ['evm'] } },
    options: [
      { name: 'Get Chain Config', value: 'getConfig', description: 'Get EVM chain configuration' },
      { name: 'Get EVM Polls', value: 'getPolls', description: 'Get EVM confirmation polls' },
      { name: 'Get Poll Details', value: 'getPollDetails', description: 'Get specific poll details' },
      { name: 'Get EVM Events', value: 'getEvents', description: 'Get EVM events' },
    ],
    default: 'getConfig',
  },
];

export const evmFields: INodeProperties[] = [
  {
    displayName: 'Chain',
    name: 'chain',
    type: 'options',
    options: EVM_CHAINS,
    required: true,
    displayOptions: { show: { resource: ['evm'], operation: ['getConfig', 'getPolls', 'getEvents'] } },
    default: 'ethereum',
  },
  {
    displayName: 'Poll ID',
    name: 'pollId',
    type: 'string',
    required: true,
    displayOptions: { show: { resource: ['evm'], operation: ['getPollDetails'] } },
    default: '',
  },
  {
    displayName: 'Limit',
    name: 'limit',
    type: 'number',
    displayOptions: { show: { resource: ['evm'], operation: ['getPolls', 'getEvents'] } },
    default: 10,
  },
];

export async function executeEvmOperation(
  this: IExecuteFunctions,
  operation: string,
  network: NetworkType,
  index: number,
): Promise<unknown> {
  switch (operation) {
    case 'getConfig': {
      const chain = this.getNodeParameter('chain', index) as string;
      return axelarscanApiRequest.call(this, `/evm/${chain}/config`, network);
    }

    case 'getPolls': {
      const chain = this.getNodeParameter('chain', index) as string;
      const limit = this.getNodeParameter('limit', index, 10) as number;
      return axelarscanApiRequest.call(this, `/evm/${chain}/polls`, network, {
        params: { size: limit },
      });
    }

    case 'getPollDetails': {
      const pollId = this.getNodeParameter('pollId', index) as string;
      return axelarscanApiRequest.call(this, `/evm/poll/${pollId}`, network);
    }

    case 'getEvents': {
      const chain = this.getNodeParameter('chain', index) as string;
      const limit = this.getNodeParameter('limit', index, 10) as number;
      return axelarscanApiRequest.call(this, `/evm/${chain}/events`, network, {
        params: { size: limit },
      });
    }

    default:
      throw new Error(`Unknown operation: ${operation}`);
  }
}
