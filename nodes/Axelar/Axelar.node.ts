/*
 * Copyright (c) Velocity BPA, LLC
 * Licensed under the Business Source License 1.1
 * Commercial use requires a separate commercial license.
 * See LICENSE file for details.
 */

import {
  IExecuteFunctions,
  INodeExecutionData,
  INodeType,
  INodeTypeDescription,
  IDataObject,
} from 'n8n-workflow';

import {
  accountOperations,
  accountFields,
  executeAccountOperation,
  gmpOperations,
  gmpFields,
  executeGmpOperation,
  itsOperations,
  itsFields,
  executeItsOperation,
  squidOperations,
  squidFields,
  executeSquidOperation,
  chainOperations,
  chainFields,
  executeChainOperation,
  crossChainTransferOperations,
  crossChainTransferFields,
  executeCrossChainTransferOperation,
  validatorOperations,
  validatorFields,
  executeValidatorOperation,
  stakingOperations,
  stakingFields,
  executeStakingOperation,
  assetOperations,
  assetFields,
  executeAssetOperation,
  gatewayOperations,
  gatewayFields,
  executeGatewayOperation,
  governanceOperations,
  governanceFields,
  executeGovernanceOperation,
  ibcOperations,
  ibcFields,
  executeIbcOperation,
  amplifierOperations,
  amplifierFields,
  executeAmplifierOperation,
  depositAddressOperations,
  depositAddressFields,
  executeDepositAddressOperation,
  evmOperations,
  evmFields,
  executeEvmOperation,
  utilityOperations,
  utilityFields,
  executeUtilityOperation,
} from './actions';
import { NetworkType } from './constants/endpoints';

// Emit licensing notice once per node load
const LICENSING_NOTICE = `[Velocity BPA Licensing Notice]

This n8n node is licensed under the Business Source License 1.1 (BSL 1.1).

Use of this node by for-profit organizations in production environments requires a commercial license from Velocity BPA.

For licensing information, visit https://velobpa.com/licensing or contact licensing@velobpa.com.`;

let licensingNoticeEmitted = false;

export class Axelar implements INodeType {
  description: INodeTypeDescription = {
    displayName: 'Axelar',
    name: 'axelar',
    icon: 'file:axelar.svg',
    group: ['transform'],
    version: 1,
    subtitle: '={{$parameter["operation"] + ": " + $parameter["resource"]}}',
    description: 'Interact with Axelar Network cross-chain protocol',
    defaults: {
      name: 'Axelar',
    },
    inputs: ['main'],
    outputs: ['main'],
    credentials: [
      {
        name: 'axelarApi',
        required: false,
      },
      {
        name: 'axelarNetwork',
        required: false,
      },
      {
        name: 'axelarEvmGateway',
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
          { name: 'Devnet', value: 'devnet' },
        ],
        default: 'mainnet',
        description: 'The Axelar network to use',
      },
      {
        displayName: 'Resource',
        name: 'resource',
        type: 'options',
        noDataExpression: true,
        options: [
          { name: 'Account', value: 'account' },
          { name: 'Amplifier', value: 'amplifier' },
          { name: 'Asset', value: 'asset' },
          { name: 'Chain', value: 'chain' },
          { name: 'Cross-Chain Transfer', value: 'crossChainTransfer' },
          { name: 'Deposit Address', value: 'depositAddress' },
          { name: 'EVM', value: 'evm' },
          { name: 'Gateway', value: 'gateway' },
          { name: 'GMP', value: 'gmp' },
          { name: 'Governance', value: 'governance' },
          { name: 'IBC', value: 'ibc' },
          { name: 'ITS', value: 'its' },
          { name: 'Squid Router', value: 'squid' },
          { name: 'Staking', value: 'staking' },
          { name: 'Utility', value: 'utility' },
          { name: 'Validator', value: 'validator' },
        ],
        default: 'gmp',
      },
      // Operations
      ...accountOperations,
      ...amplifierOperations,
      ...assetOperations,
      ...chainOperations,
      ...crossChainTransferOperations,
      ...depositAddressOperations,
      ...evmOperations,
      ...gatewayOperations,
      ...gmpOperations,
      ...governanceOperations,
      ...ibcOperations,
      ...itsOperations,
      ...squidOperations,
      ...stakingOperations,
      ...utilityOperations,
      ...validatorOperations,
      // Fields
      ...accountFields,
      ...amplifierFields,
      ...assetFields,
      ...chainFields,
      ...crossChainTransferFields,
      ...depositAddressFields,
      ...evmFields,
      ...gatewayFields,
      ...gmpFields,
      ...governanceFields,
      ...ibcFields,
      ...itsFields,
      ...squidFields,
      ...stakingFields,
      ...utilityFields,
      ...validatorFields,
    ],
  };

  async execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]> {
    // Emit licensing notice once
    if (!licensingNoticeEmitted) {
      console.warn(LICENSING_NOTICE);
      licensingNoticeEmitted = true;
    }

    const items = this.getInputData();
    const returnData: INodeExecutionData[] = [];

    for (let i = 0; i < items.length; i++) {
      try {
        const resource = this.getNodeParameter('resource', i) as string;
        const operation = this.getNodeParameter('operation', i) as string;
        const network = this.getNodeParameter('network', i, 'mainnet') as NetworkType;

        let result: unknown;

        switch (resource) {
          case 'account':
            result = await executeAccountOperation.call(this, operation, network, i);
            break;
          case 'amplifier':
            result = await executeAmplifierOperation.call(this, operation, network, i);
            break;
          case 'asset':
            result = await executeAssetOperation.call(this, operation, network, i);
            break;
          case 'chain':
            result = await executeChainOperation.call(this, operation, network, i);
            break;
          case 'crossChainTransfer':
            result = await executeCrossChainTransferOperation.call(this, operation, network, i);
            break;
          case 'depositAddress':
            result = await executeDepositAddressOperation.call(this, operation, network, i);
            break;
          case 'evm':
            result = await executeEvmOperation.call(this, operation, network, i);
            break;
          case 'gateway':
            result = await executeGatewayOperation.call(this, operation, network, i);
            break;
          case 'gmp':
            result = await executeGmpOperation.call(this, operation, network, i);
            break;
          case 'governance':
            result = await executeGovernanceOperation.call(this, operation, network, i);
            break;
          case 'ibc':
            result = await executeIbcOperation.call(this, operation, network, i);
            break;
          case 'its':
            result = await executeItsOperation.call(this, operation, network, i);
            break;
          case 'squid':
            result = await executeSquidOperation.call(this, operation, network, i);
            break;
          case 'staking':
            result = await executeStakingOperation.call(this, operation, network, i);
            break;
          case 'utility':
            result = await executeUtilityOperation.call(this, operation, network, i);
            break;
          case 'validator':
            result = await executeValidatorOperation.call(this, operation, network, i);
            break;
          default:
            throw new Error(`Unknown resource: ${resource}`);
        }

        const executionData = this.helpers.constructExecutionMetaData(
          this.helpers.returnJsonArray(result as IDataObject | IDataObject[]),
          { itemData: { item: i } },
        );
        returnData.push(...executionData);
      } catch (error) {
        if (this.continueOnFail()) {
          returnData.push({
            json: { error: (error as Error).message },
            pairedItem: { item: i },
          });
          continue;
        }
        throw error;
      }
    }

    return [returnData];
  }
}
