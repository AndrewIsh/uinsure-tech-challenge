import axios from 'axios';
import type { AxiosResponse } from 'axios';
import { FormDefinition } from './types';

export const getBuyToLet = async (): Promise<FormDefinition> => {
  const url = '/api/buytolet';

  return axios
    .get(url)
    .then((response: AxiosResponse<FormDefinition>) => response.data);
};
