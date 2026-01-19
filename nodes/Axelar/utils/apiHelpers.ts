/*
 * Copyright (c) Velocity BPA, LLC
 * Licensed under the Business Source License 1.1
 * Commercial use requires a separate commercial license.
 * See LICENSE file for details.
 */

import axios, { AxiosRequestConfig, AxiosResponse } from 'axios';
import { IExecuteFunctions, ILoadOptionsFunctions, IPollFunctions, NodeApiError } from 'n8n-workflow';
import { getEndpoints, NetworkType } from '../constants/endpoints';

export interface ApiRequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE';
  body?: object;
  headers?: Record<string, string>;
  params?: Record<string, string | number | boolean | undefined>;
}

type NodeFunctions = IExecuteFunctions | ILoadOptionsFunctions | IPollFunctions;

export async function axelarApiRequest(
  this: NodeFunctions,
  endpoint: 'lcd' | 'rpc' | 'gmp' | 'axelarscan' | 'squid',
  path: string,
  network: NetworkType = 'mainnet',
  options: ApiRequestOptions = {},
): Promise<unknown> {
  const endpoints = getEndpoints(network);
  const baseUrl = endpoints[endpoint];
  const url = `${baseUrl}${path}`;

  const config: AxiosRequestConfig = {
    method: options.method || 'GET',
    url,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    params: options.params,
    data: options.body,
  };

  try {
    const response: AxiosResponse = await axios(config);
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new NodeApiError(this.getNode(), {
        message: error.response?.data?.message || error.message,
        httpCode: String(error.response?.status || 500),
      });
    }
    throw error;
  }
}

export async function gmpApiRequest(
  this: NodeFunctions,
  path: string,
  network: NetworkType = 'mainnet',
  options: ApiRequestOptions = {},
): Promise<unknown> {
  return axelarApiRequest.call(this, 'gmp', path, network, options);
}

export async function axelarscanApiRequest(
  this: NodeFunctions,
  path: string,
  network: NetworkType = 'mainnet',
  options: ApiRequestOptions = {},
): Promise<unknown> {
  return axelarApiRequest.call(this, 'axelarscan', path, network, options);
}

export async function squidApiRequest(
  this: NodeFunctions,
  path: string,
  network: NetworkType = 'mainnet',
  options: ApiRequestOptions = {},
): Promise<unknown> {
  return axelarApiRequest.call(this, 'squid', path, network, options);
}

export async function lcdApiRequest(
  this: NodeFunctions,
  path: string,
  network: NetworkType = 'mainnet',
  options: ApiRequestOptions = {},
): Promise<unknown> {
  return axelarApiRequest.call(this, 'lcd', path, network, options);
}
