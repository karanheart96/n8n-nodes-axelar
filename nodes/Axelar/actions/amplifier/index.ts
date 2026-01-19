/*
 * Copyright (c) Velocity BPA, LLC
 * Licensed under the Business Source License 1.1
 * Commercial use requires a separate commercial license.
 * See LICENSE file for details.
 */

import { IExecuteFunctions, INodeProperties } from 'n8n-workflow';
import { axelarscanApiRequest } from '../../utils/apiHelpers';
import { NetworkType } from '../../constants/endpoints';

export const amplifierOperations: INodeProperties[] = [
  {
    displayName: 'Operation',
    name: 'operation',
    type: 'options',
    noDataExpression: true,
    displayOptions: { show: { resource: ['amplifier'] } },
    options: [
      { name: 'Get Verifiers', value: 'getVerifiers', description: 'Get amplifier verifiers' },
      { name: 'Get Verifier Info', value: 'getVerifierInfo', description: 'Get specific verifier information' },
      { name: 'Get Network Status', value: 'getStatus', description: 'Get amplifier network status' },
      { name: 'Get Chains', value: 'getChains', description: 'Get amplifier-supported chains' },
    ],
    default: 'getVerifiers',
  },
];

export const amplifierFields: INodeProperties[] = [
  {
    displayName: 'Verifier Address',
    name: 'verifierAddress',
    type: 'string',
    required: true,
    displayOptions: { show: { resource: ['amplifier'], operation: ['getVerifierInfo'] } },
    default: '',
    placeholder: 'axelar1...',
  },
];

export async function executeAmplifierOperation(
  this: IExecuteFunctions,
  operation: string,
  network: NetworkType,
  index: number,
): Promise<unknown> {
  switch (operation) {
    case 'getVerifiers':
      return axelarscanApiRequest.call(this, '/amplifier/verifiers', network);

    case 'getVerifierInfo': {
      const address = this.getNodeParameter('verifierAddress', index) as string;
      return axelarscanApiRequest.call(this, `/amplifier/verifier/${address}`, network);
    }

    case 'getStatus':
      return axelarscanApiRequest.call(this, '/amplifier/status', network);

    case 'getChains':
      return axelarscanApiRequest.call(this, '/amplifier/chains', network);

    default:
      throw new Error(`Unknown operation: ${operation}`);
  }
}
