import { FormDefinition } from '@/services/types';
import { Household } from '@/components/forms/household/types';
import { FormSchema } from '@/core/types';

export interface UseHousehold {
  emptyForm?: Household;
  schema?: FormSchema;
  form?: FormDefinition;
}

export interface UseBuyToLet {
  emptyForm?: FormDefinition;
  schema?: FormSchema;
  form?: FormDefinition;
}
