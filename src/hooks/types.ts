import { FormSchema } from '@/core/types';
import { FormDefinition } from '@/services/types';

export interface UseHousehold {
  emptyForm?: FormDefinition;
  schema?: FormSchema;
  householdForm?: FormDefinition;
}

export interface UseBuyToLet {
  emptyForm?: FormDefinition;
  schema?: FormSchema;
  buyToLetForm?: FormDefinition;
}
