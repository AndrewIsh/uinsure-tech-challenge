import axios from 'axios';
import type { AxiosResponse } from 'axios';
import { FormDefinition } from './types';

export const getHousehold = async () => {
  const url = '/api/household';

  return axios
    .get(url)
    .then((response: AxiosResponse<FormDefinition>) => response.data);
};
