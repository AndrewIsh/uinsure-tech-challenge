import axios from 'axios';
import type { AxiosResponse } from 'axios';
import { apiUrl } from '@/core/constants';
import { FormDefinition } from './types';

export const getHousehold = async () => {
  const url = `${apiUrl}/household`;

  return axios
    .get(url)
    .then((response: AxiosResponse<FormDefinition>) => response.data);
};
