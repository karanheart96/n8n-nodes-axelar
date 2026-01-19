/*
 * Copyright (c) Velocity BPA, LLC
 * Licensed under the Business Source License 1.1
 * Commercial use requires a separate commercial license.
 * See LICENSE file for details.
 */

import { ICredentialType, INodeProperties } from 'n8n-workflow';

export class AxelarNetwork implements ICredentialType {
  name = 'axelarNetwork';
  displayName = 'Axelar Network';
  documentationUrl = 'https://docs.axelar.dev/';
  properties: INodeProperties[] = [
    {
      displayName: 'Network',
      name: 'network',
      type: 'options',
      options: [
        { name: 'Mainnet', value: 'mainnet' },
        { name: 'Testnet', value: 'testnet' },
        { name: 'Devnet', value: 'devnet' },
      ],
      default: 'mainnet',
      description: 'The Axelar network environment',
    },
    {
      displayName: 'Axelar LCD URL (Optional)',
      name: 'lcdUrl',
      type: 'string',
      default: '',
      placeholder: 'https://lcd-axelar.imperator.co',
      description: 'Custom LCD endpoint URL (leave empty to use default)',
    },
    {
      displayName: 'Axelar RPC URL (Optional)',
      name: 'rpcUrl',
      type: 'string',
      default: '',
      placeholder: 'https://rpc-axelar.imperator.co',
      description: 'Custom RPC endpoint URL (leave empty to use default)',
    },
  ];
}
