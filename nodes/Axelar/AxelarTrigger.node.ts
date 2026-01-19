/*
 * Copyright (c) Velocity BPA, LLC
 * Licensed under the Business Source License 1.1
 * Commercial use requires a separate commercial license.
 * See LICENSE file for details.
 */

import {
  IPollFunctions,
  INodeExecutionData,
  INodeType,
  INodeTypeDescription,
  IDataObject,
} from 'n8n-workflow';

import { gmpApiRequest, axelarscanApiRequest } from './utils/apiHelpers';
import { NetworkType } from './constants/endpoints';
import { ALL_CHAINS } from './constants/chains';

// Emit licensing notice once per node load
const LICENSING_NOTICE = `[Velocity BPA Licensing Notice]

This n8n node is licensed under the Business Source License 1.1 (BSL 1.1).

Use of this node by for-profit organizations in production environments requires a commercial license from Velocity BPA.

For licensing information, visit https://velobpa.com/licensing or contact licensing@velobpa.com.`;

let licensingNoticeEmitted = false;

export class AxelarTrigger implements INodeType {
  description: INodeTypeDescription = {
    displayName: 'Axelar Trigger',
    name: 'axelarTrigger',
    icon: 'file:axelar.svg',
    group: ['trigger'],
    version: 1,
    subtitle: '={{$parameter["triggerType"]}}',
    description: 'Monitor Axelar Network events',
    defaults: {
      name: 'Axelar Trigger',
    },
    inputs: [],
    outputs: ['main'],
    polling: true,
    credentials: [
      {
        name: 'axelarApi',
        required: false,
      },
    ],
    properties: [
      {
        displayName: 'Network',
        name: 'network',
        type: 'options',
        options: [
          { name: 'Mainnet', value: 'mainnet' },
          { name: 'Testnet', value: 'testnet' },
        ],
        default: 'mainnet',
      },
      {
        displayName: 'Trigger Type',
        name: 'triggerType',
        type: 'options',
        options: [
          { name: 'GMP Messages', value: 'gmpMessages', description: 'Monitor GMP messages' },
          { name: 'Cross-Chain Transfers', value: 'transfers', description: 'Monitor cross-chain transfers' },
          { name: 'ITS Transfers', value: 'itsTransfers', description: 'Monitor ITS token transfers' },
        ],
        default: 'gmpMessages',
      },
      {
        displayName: 'Source Chain',
        name: 'sourceChain',
        type: 'options',
        options: [{ name: 'All Chains', value: '' }, ...ALL_CHAINS],
        default: '',
        description: 'Filter by source chain (optional)',
      },
      {
        displayName: 'Destination Chain',
        name: 'destinationChain',
        type: 'options',
        options: [{ name: 'All Chains', value: '' }, ...ALL_CHAINS],
        default: '',
        description: 'Filter by destination chain (optional)',
      },
      {
        displayName: 'Status Filter',
        name: 'statusFilter',
        type: 'options',
        displayOptions: { show: { triggerType: ['gmpMessages'] } },
        options: [
          { name: 'All', value: '' },
          { name: 'Called', value: 'called' },
          { name: 'Approved', value: 'approved' },
          { name: 'Executed', value: 'executed' },
          { name: 'Error', value: 'error' },
        ],
        default: '',
      },
      {
        displayName: 'Poll Interval',
        name: 'pollInterval',
        type: 'number',
        default: 60,
        description: 'How often to poll for new events (in seconds)',
      },
    ],
  };

  async poll(this: IPollFunctions): Promise<INodeExecutionData[][] | null> {
    // Emit licensing notice once
    if (!licensingNoticeEmitted) {
      console.warn(LICENSING_NOTICE);
      licensingNoticeEmitted = true;
    }

    const network = this.getNodeParameter('network', 'mainnet') as NetworkType;
    const triggerType = this.getNodeParameter('triggerType') as string;
    const sourceChain = this.getNodeParameter('sourceChain', '') as string;
    const destinationChain = this.getNodeParameter('destinationChain', '') as string;

    const webhookData = this.getWorkflowStaticData('node');
    const lastTimestamp = webhookData.lastTimestamp as number | undefined;
    const now = Date.now();

    let results: IDataObject[] = [];

    try {
      switch (triggerType) {
        case 'gmpMessages': {
          const statusFilter = this.getNodeParameter('statusFilter', '') as string;
          const params: Record<string, string | number> = { size: 20 };
          if (sourceChain) params.sourceChain = sourceChain;
          if (destinationChain) params.destinationChain = destinationChain;
          if (statusFilter) params.status = statusFilter;

          const response = (await gmpApiRequest.call(this, '/searchGMP', network, {
            method: 'POST',
            body: params,
          })) as IDataObject;

          results = ((response.data as IDataObject[]) || []).filter((item: IDataObject) => {
            const itemTime = new Date((item.created_at as IDataObject)?.ms as number || 0).getTime();
            return !lastTimestamp || itemTime > lastTimestamp;
          });
          break;
        }

        case 'transfers': {
          const params: Record<string, string | number> = { size: 20 };
          if (sourceChain) params.sourceChain = sourceChain;
          if (destinationChain) params.destinationChain = destinationChain;

          const response = (await axelarscanApiRequest.call(
            this,
            '/transfers',
            network,
            { params },
          )) as IDataObject;

          results = ((response.data as IDataObject[]) || []).filter((item: IDataObject) => {
            const itemTime = new Date((item.created_at as IDataObject)?.ms as number || 0).getTime();
            return !lastTimestamp || itemTime > lastTimestamp;
          });
          break;
        }

        case 'itsTransfers': {
          const params: Record<string, string | number> = { size: 20 };
          if (sourceChain) params.sourceChain = sourceChain;
          if (destinationChain) params.destinationChain = destinationChain;

          const response = (await axelarscanApiRequest.call(
            this,
            '/its/transfers',
            network,
            { params },
          )) as IDataObject;

          results = ((response.data as IDataObject[]) || []).filter((item: IDataObject) => {
            const itemTime = new Date((item.created_at as IDataObject)?.ms as number || 0).getTime();
            return !lastTimestamp || itemTime > lastTimestamp;
          });
          break;
        }
      }

      webhookData.lastTimestamp = now;

      if (results.length === 0) {
        return null;
      }

      return [results.map((item) => ({ json: item }))];
    } catch (error) {
      throw error;
    }
  }
}
