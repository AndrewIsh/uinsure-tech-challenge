import axios from 'axios';
import type { AxiosResponse } from 'axios';
import { apiUrl } from '@/core/constants';
import { FormResponse } from './types';

export const getHousehold = async (): Promise<FormResponse> => {
  const url = `${apiUrl}/household`;

  return axios
    .get(url)
    .then((response: AxiosResponse<FormResponse>) => response.data);
};
