/*
 * Copyright (c) Velocity BPA, LLC
 * Licensed under the Business Source License 1.1
 * Commercial use requires a separate commercial license.
 * See LICENSE file for details.
 */

import { IExecuteFunctions, INodeProperties } from 'n8n-workflow';
import { lcdApiRequest, axelarscanApiRequest } from '../../utils/apiHelpers';
import { NetworkType } from '../../constants/endpoints';

export const validatorOperations: INodeProperties[] = [
  {
    displayName: 'Operation',
    name: 'operation',
    type: 'options',
    noDataExpression: true,
    displayOptions: { show: { resource: ['validator'] } },
    options: [
      { name: 'Get All Validators', value: 'getAll', description: 'Get all validators' },
      { name: 'Get Validator Info', value: 'getInfo', description: 'Get validator information' },
      { name: 'Get Uptime', value: 'getUptime', description: 'Get validator uptime' },
      { name: 'Get Voting History', value: 'getVotingHistory', description: 'Get validator voting history' },
    ],
    default: 'getAll',
  },
];

export const validatorFields: INodeProperties[] = [
  {
    displayName: 'Validator Address',
    name: 'validatorAddress',
    type: 'string',
    required: true,
    displayOptions: { show: { resource: ['validator'], operation: ['getInfo', 'getUptime', 'getVotingHistory'] } },
    default: '',
    placeholder: 'axelarvaloper1...',
  },
  {
    displayName: 'Status Filter',
    name: 'statusFilter',
    type: 'options',
    displayOptions: { show: { resource: ['validator'], operation: ['getAll'] } },
    options: [
      { name: 'All', value: '' },
      { name: 'Active', value: 'BOND_STATUS_BONDED' },
      { name: 'Inactive', value: 'BOND_STATUS_UNBONDED' },
      { name: 'Unbonding', value: 'BOND_STATUS_UNBONDING' },
    ],
    default: '',
  },
];

export async function executeValidatorOperation(
  this: IExecuteFunctions,
  operation: string,
  network: NetworkType,
  index: number,
): Promise<unknown> {
  switch (operation) {
    case 'getAll': {
      const status = this.getNodeParameter('statusFilter', index, '') as string;
      const params = status ? { status } : undefined;
      return lcdApiRequest.call(this, '/cosmos/staking/v1beta1/validators', network, { params });
    }

    case 'getInfo': {
      const address = this.getNodeParameter('validatorAddress', index) as string;
      return lcdApiRequest.call(this, `/cosmos/staking/v1beta1/validators/${address}`, network);
    }

    case 'getUptime': {
      const address = this.getNodeParameter('validatorAddress', index) as string;
      return axelarscanApiRequest.call(this, `/validator/${address}/uptime`, network);
    }

    case 'getVotingHistory': {
      const address = this.getNodeParameter('validatorAddress', index) as string;
      return axelarscanApiRequest.call(this, `/validator/${address}/votes`, network);
    }

    default:
      throw new Error(`Unknown operation: ${operation}`);
  }
}
