/*
 * Copyright (c) Velocity BPA, LLC
 * Licensed under the Business Source License 1.1
 * Commercial use requires a separate commercial license.
 * See LICENSE file for details.
 */

export function formatAmount(amount: string | number, decimals: number = 6): string {
  const value = typeof amount === 'string' ? parseFloat(amount) : amount;
  return (value / Math.pow(10, decimals)).toFixed(decimals);
}

export function parseAmount(amount: string | number, decimals: number = 6): string {
  const value = typeof amount === 'string' ? parseFloat(amount) : amount;
  return Math.floor(value * Math.pow(10, decimals)).toString();
}

export function formatTimestamp(timestamp: number | string): string {
  const date = new Date(typeof timestamp === 'string' ? parseInt(timestamp) * 1000 : timestamp * 1000);
  return date.toISOString();
}

export function truncateAddress(address: string, startChars: number = 6, endChars: number = 4): string {
  if (address.length <= startChars + endChars) {
    return address;
  }
  return `${address.slice(0, startChars)}...${address.slice(-endChars)}`;
}

export function formatGmpStatus(status: string): string {
  const statusMap: Record<string, string> = {
    'source_gateway_called': 'Source Gateway Called',
    'destination_gateway_approved': 'Destination Gateway Approved',
    'destination_executed': 'Executed',
    'error': 'Error',
    'insufficient_fee': 'Insufficient Fee',
    'express_executed': 'Express Executed',
  };
  return statusMap[status] || status;
}
