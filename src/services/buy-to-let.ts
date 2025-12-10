import axios from 'axios';
import type { AxiosResponse } from 'axios';
import { apiUrl } from '@/core/constants';
import { FormResponse } from './types';

export const getBuyToLet = async (): Promise<FormResponse> => {
  const url = `${apiUrl}/buy-to-let`;

  return axios
    .get(url)
    .then((response: AxiosResponse<FormResponse>) => response.data);
};
