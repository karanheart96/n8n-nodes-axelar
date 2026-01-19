/*
 * Copyright (c) Velocity BPA, LLC
 * Licensed under the Business Source License 1.1
 * Commercial use requires a separate commercial license.
 * See LICENSE file for details.
 */

import { IExecuteFunctions, INodeProperties } from 'n8n-workflow';
import { lcdApiRequest } from '../../utils/apiHelpers';
import { NetworkType } from '../../constants/endpoints';

export const stakingOperations: INodeProperties[] = [
  {
    displayName: 'Operation',
    name: 'operation',
    type: 'options',
    noDataExpression: true,
    displayOptions: { show: { resource: ['staking'] } },
    options: [
      { name: 'Get Pool Info', value: 'getPool', description: 'Get staking pool information' },
      { name: 'Get Inflation', value: 'getInflation', description: 'Get current inflation rate' },
      { name: 'Get Parameters', value: 'getParams', description: 'Get staking parameters' },
      { name: 'Get Rewards', value: 'getRewards', description: 'Get delegation rewards' },
    ],
    default: 'getPool',
  },
];

export const stakingFields: INodeProperties[] = [
  {
    displayName: 'Delegator Address',
    name: 'delegatorAddress',
    type: 'string',
    required: true,
    displayOptions: { show: { resource: ['staking'], operation: ['getRewards'] } },
    default: '',
    placeholder: 'axelar1...',
  },
];

export async function executeStakingOperation(
  this: IExecuteFunctions,
  operation: string,
  network: NetworkType,
  index: number,
): Promise<unknown> {
  switch (operation) {
    case 'getPool':
      return lcdApiRequest.call(this, '/cosmos/staking/v1beta1/pool', network);

    case 'getInflation':
      return lcdApiRequest.call(this, '/cosmos/mint/v1beta1/inflation', network);

    case 'getParams':
      return lcdApiRequest.call(this, '/cosmos/staking/v1beta1/params', network);

    case 'getRewards': {
      const address = this.getNodeParameter('delegatorAddress', index) as string;
      return lcdApiRequest.call(this, `/cosmos/distribution/v1beta1/delegators/${address}/rewards`, network);
    }

    default:
      throw new Error(`Unknown operation: ${operation}`);
  }
}
