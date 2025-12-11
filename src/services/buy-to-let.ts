import axios from 'axios';
import type { AxiosResponse } from 'axios';
import { apiUrl } from '@/core/constants';
import { FormDefinition } from './types';

export const getBuyToLet = async (): Promise<FormDefinition> => {
  const url = `${apiUrl}/buytolet`;

  return axios
    .get(url)
    .then((response: AxiosResponse<FormDefinition>) => response.data);
};
