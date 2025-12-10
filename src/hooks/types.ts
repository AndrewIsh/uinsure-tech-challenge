import { FormResponse } from '@/services/types';
import { QueryObserverResult, RefetchOptions } from '@tanstack/react-query';

export interface UseForms {
  buyToLetForm?: FormResponse;
  fetchBuyToLetForm: (
    options?: RefetchOptions | undefined
  ) => Promise<QueryObserverResult<FormResponse, Error>>;
  householdForm?: FormResponse;
  fetchHouseholdForm: (
    options?: RefetchOptions | undefined
  ) => Promise<QueryObserverResult<FormResponse, Error>>;
}
