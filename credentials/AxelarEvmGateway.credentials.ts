/*
 * Copyright (c) Velocity BPA, LLC
 * Licensed under the Business Source License 1.1
 * Commercial use requires a separate commercial license.
 * See LICENSE file for details.
 */

import { ICredentialType, INodeProperties } from 'n8n-workflow';

export class AxelarEvmGateway implements ICredentialType {
  name = 'axelarEvmGateway';
  displayName = 'Axelar EVM Gateway';
  documentationUrl = 'https://docs.axelar.dev/';
  properties: INodeProperties[] = [
    {
      displayName: 'Private Key',
      name: 'privateKey',
      type: 'string',
      typeOptions: { password: true },
      default: '',
      description: 'EVM wallet private key for signing transactions',
    },
    {
      displayName: 'RPC URL',
      name: 'rpcUrl',
      type: 'string',
      default: '',
      placeholder: 'https://eth-mainnet.g.alchemy.com/v2/...',
      description: 'RPC endpoint URL for the EVM chain',
    },
  ];
}
