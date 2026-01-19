/*
 * Copyright (c) Velocity BPA, LLC
 * Licensed under the Business Source License 1.1
 * Commercial use requires a separate commercial license.
 * See LICENSE file for details.
 */

import { IExecuteFunctions, INodeProperties } from 'n8n-workflow';
import { lcdApiRequest } from '../../utils/apiHelpers';
import { NetworkType } from '../../constants/endpoints';

export const accountOperations: INodeProperties[] = [
  {
    displayName: 'Operation',
    name: 'operation',
    type: 'options',
    noDataExpression: true,
    displayOptions: { show: { resource: ['account'] } },
    options: [
      { name: 'Get Balance', value: 'getBalance', description: 'Get account balance' },
      { name: 'Get Delegations', value: 'getDelegations', description: 'Get account delegations' },
      { name: 'Get Transactions', value: 'getTransactions', description: 'Get account transactions' },
      { name: 'Get Info', value: 'getInfo', description: 'Get account information' },
    ],
    default: 'getBalance',
  },
];

export const accountFields: INodeProperties[] = [
  {
    displayName: 'Address',
    name: 'address',
    type: 'string',
    required: true,
    displayOptions: { show: { resource: ['account'] } },
    default: '',
    placeholder: 'axelar1...',
    description: 'The Axelar address to query',
  },
];

export async function executeAccountOperation(
  this: IExecuteFunctions,
  operation: string,
  network: NetworkType,
  index: number,
): Promise<unknown> {
  const address = this.getNodeParameter('address', index) as string;

  switch (operation) {
    case 'getBalance':
      return lcdApiRequest.call(this, `/cosmos/bank/v1beta1/balances/${address}`, network);

    case 'getDelegations':
      return lcdApiRequest.call(this, `/cosmos/staking/v1beta1/delegations/${address}`, network);

    case 'getTransactions':
      return lcdApiRequest.call(
        this,
        `/cosmos/tx/v1beta1/txs?events=message.sender='${address}'`,
        network,
      );

    case 'getInfo':
      return lcdApiRequest.call(this, `/cosmos/auth/v1beta1/accounts/${address}`, network);

    default:
      throw new Error(`Unknown operation: ${operation}`);
  }
}
