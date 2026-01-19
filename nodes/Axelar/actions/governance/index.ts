/*
 * Copyright (c) Velocity BPA, LLC
 * Licensed under the Business Source License 1.1
 * Commercial use requires a separate commercial license.
 * See LICENSE file for details.
 */

import { IExecuteFunctions, INodeProperties } from 'n8n-workflow';
import { lcdApiRequest } from '../../utils/apiHelpers';
import { NetworkType } from '../../constants/endpoints';

export const governanceOperations: INodeProperties[] = [
  {
    displayName: 'Operation',
    name: 'operation',
    type: 'options',
    noDataExpression: true,
    displayOptions: { show: { resource: ['governance'] } },
    options: [
      { name: 'Get Proposals', value: 'getProposals', description: 'Get governance proposals' },
      { name: 'Get Proposal', value: 'getProposal', description: 'Get specific proposal' },
      { name: 'Get Votes', value: 'getVotes', description: 'Get votes for proposal' },
      { name: 'Get Parameters', value: 'getParams', description: 'Get governance parameters' },
    ],
    default: 'getProposals',
  },
];

export const governanceFields: INodeProperties[] = [
  {
    displayName: 'Proposal ID',
    name: 'proposalId',
    type: 'string',
    required: true,
    displayOptions: { show: { resource: ['governance'], operation: ['getProposal', 'getVotes'] } },
    default: '',
  },
  {
    displayName: 'Status Filter',
    name: 'statusFilter',
    type: 'options',
    displayOptions: { show: { resource: ['governance'], operation: ['getProposals'] } },
    options: [
      { name: 'All', value: '' },
      { name: 'Voting Period', value: 'PROPOSAL_STATUS_VOTING_PERIOD' },
      { name: 'Passed', value: 'PROPOSAL_STATUS_PASSED' },
      { name: 'Rejected', value: 'PROPOSAL_STATUS_REJECTED' },
      { name: 'Deposit Period', value: 'PROPOSAL_STATUS_DEPOSIT_PERIOD' },
    ],
    default: '',
  },
];

export async function executeGovernanceOperation(
  this: IExecuteFunctions,
  operation: string,
  network: NetworkType,
  index: number,
): Promise<unknown> {
  switch (operation) {
    case 'getProposals': {
      const status = this.getNodeParameter('statusFilter', index, '') as string;
      const params = status ? { proposal_status: status } : undefined;
      return lcdApiRequest.call(this, '/cosmos/gov/v1beta1/proposals', network, { params });
    }

    case 'getProposal': {
      const proposalId = this.getNodeParameter('proposalId', index) as string;
      return lcdApiRequest.call(this, `/cosmos/gov/v1beta1/proposals/${proposalId}`, network);
    }

    case 'getVotes': {
      const proposalId = this.getNodeParameter('proposalId', index) as string;
      return lcdApiRequest.call(this, `/cosmos/gov/v1beta1/proposals/${proposalId}/votes`, network);
    }

    case 'getParams':
      return lcdApiRequest.call(this, '/cosmos/gov/v1beta1/params/voting', network);

    default:
      throw new Error(`Unknown operation: ${operation}`);
  }
}
