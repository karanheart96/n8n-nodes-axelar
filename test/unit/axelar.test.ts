/*
 * Copyright (c) Velocity BPA, LLC
 * Licensed under the Business Source License 1.1
 * Commercial use requires a separate commercial license.
 * See LICENSE file for details.
 */

import {
  isValidEvmAddress,
  isValidTxHash,
  isValidAxelarAddress,
  isValidCosmosAddress,
} from '../../nodes/Axelar/utils/validators';

import {
  formatAmount,
  parseAmount,
  truncateAddress,
  formatGmpStatus,
} from '../../nodes/Axelar/utils/formatters';

import { getEndpoints, NetworkType } from '../../nodes/Axelar/constants/endpoints';

describe('Validators', () => {
  describe('isValidEvmAddress', () => {
    it('should return true for valid EVM addresses', () => {
      expect(isValidEvmAddress('0x742d35cc6634c0532925a3b844bc9e7595f5dc3a')).toBe(true);
      expect(isValidEvmAddress('0x0000000000000000000000000000000000000000')).toBe(true);
    });

    it('should return false for invalid EVM addresses', () => {
      expect(isValidEvmAddress('invalid')).toBe(false);
      expect(isValidEvmAddress('0x123')).toBe(false);
    });
  });

  describe('isValidTxHash', () => {
    it('should return true for valid transaction hashes', () => {
      const validHash = '0x' + 'a'.repeat(64);
      expect(isValidTxHash(validHash)).toBe(true);
    });

    it('should return false for invalid transaction hashes', () => {
      expect(isValidTxHash('invalid')).toBe(false);
      expect(isValidTxHash('0x123')).toBe(false);
    });
  });

  describe('isValidAxelarAddress', () => {
    it('should return true for valid Axelar addresses', () => {
      const validAddress = 'axelar' + 'a'.repeat(39);
      expect(isValidAxelarAddress(validAddress)).toBe(true);
    });

    it('should return false for invalid Axelar addresses', () => {
      expect(isValidAxelarAddress('invalid')).toBe(false);
    });
  });

  describe('isValidCosmosAddress', () => {
    it('should validate Cosmos addresses', () => {
      const validAddress = 'osmo' + 'a'.repeat(39);
      expect(isValidCosmosAddress(validAddress)).toBe(true);
    });
  });
});

describe('Formatters', () => {
  describe('formatAmount', () => {
    it('should format amounts correctly', () => {
      expect(formatAmount('1000000', 6)).toBe('1.000000');
      expect(formatAmount(1000000000000000000, 18)).toBe('1.000000000000000000');
    });
  });

  describe('parseAmount', () => {
    it('should parse amounts correctly', () => {
      expect(parseAmount('1', 6)).toBe('1000000');
      expect(parseAmount(1.5, 6)).toBe('1500000');
    });
  });

  describe('truncateAddress', () => {
    it('should truncate addresses correctly', () => {
      const address = '0x742d35cc6634c0532925a3b844bc9e7595f5dc3a';
      expect(truncateAddress(address)).toBe('0x742d...dc3a');
    });

    it('should return short addresses unchanged', () => {
      expect(truncateAddress('0x123')).toBe('0x123');
    });
  });

  describe('formatGmpStatus', () => {
    it('should format GMP statuses correctly', () => {
      expect(formatGmpStatus('destination_executed')).toBe('Executed');
      expect(formatGmpStatus('source_gateway_called')).toBe('Source Gateway Called');
      expect(formatGmpStatus('unknown_status')).toBe('unknown_status');
    });
  });
});

describe('Endpoints', () => {
  describe('getEndpoints', () => {
    it('should return correct endpoints for mainnet', () => {
      const endpoints = getEndpoints('mainnet');
      expect(endpoints.lcd).toContain('imperator.co');
      expect(endpoints.gmp).toContain('api.gmp.axelarscan.io');
    });

    it('should return correct endpoints for testnet', () => {
      const endpoints = getEndpoints('testnet');
      expect(endpoints.lcd).toContain('testnet');
      expect(endpoints.gmp).toContain('testnet');
    });

    it('should default to mainnet for unknown networks', () => {
      const endpoints = getEndpoints('unknown' as NetworkType);
      expect(endpoints).toEqual(getEndpoints('mainnet'));
    });
  });
});
